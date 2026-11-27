import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import nodemailer from "nodemailer";
import { fileURLToPath } from "node:url";
import path from "node:path";
import Message from "./models/Message.js";

const app = express();
const port = Number(process.env.PORT) || 5000;
const username = process.env.GITHUB_USERNAME || "mudabbira101";
const contactEmail = process.env.CONTACT_EMAIL || "mudabbira101@gmail.com";
const gmailUser = process.env.GMAIL_USER;
const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
const mailTransport = gmailUser && gmailAppPassword
  ? nodemailer.createTransport({
      service: "gmail",
      auth: { user: gmailUser, pass: gmailAppPassword },
    })
  : null;
const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cache = new Map();
const pendingPages = new Map();
const cacheDuration = 5 * 60 * 1000;

app.use(express.json({ limit: "20kb" }));

async function githubRequest(resource) {
  const cached = cache.get(resource);
  if (cached && Date.now() - cached.savedAt < cacheDuration) {
    return cached.data;
  }

  const response = await fetch(`https://api.github.com${resource}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "Mudabbir-Ali-Portfolio",
    },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    const error = new Error(`GitHub returned ${response.status}`);
    error.status = response.status;
    throw error;
  }

  const data = await response.json();
  cache.set(resource, { data, savedAt: Date.now() });
  return data;
}

async function githubPage(resource) {
  const cacheKey = `html:${resource}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.savedAt < cacheDuration) {
    return cached.data;
  }

  if (pendingPages.has(resource)) {
    return pendingPages.get(resource);
  }

  const request = (async () => {
    const response = await fetch(`https://github.com${resource}`, {
      headers: {
        Accept: "text/html",
        "User-Agent": "Mozilla/5.0 (compatible; Mudabbir-Ali-Portfolio/1.0)",
      },
      signal: AbortSignal.timeout(12000),
    });

    if (!response.ok) {
      const error = new Error(`GitHub profile page returned ${response.status}`);
      error.status = response.status;
      throw error;
    }

    const html = await response.text();
    cache.set(cacheKey, { data: html, savedAt: Date.now() });
    return html;
  })();
  pendingPages.set(resource, request);

  try {
    return await request;
  } finally {
    pendingPages.delete(resource);
  }
}

function stripHtml(value = "") {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&middot;/gi, "·")
    .replace(/&quot;/gi, "\"")
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_match, code) => String.fromCodePoint(Number(code)))
    .replace(/\s+/g, " ")
    .trim();
}

function parseGitHubProfile(html) {
  const fullName = html.match(/<span\b[^>]*class="[^"]*\bp-name\b[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
  const location = html.match(/<li\b[^>]*itemprop="homeLocation"[^>]*aria-label="Home location:\s*([^"]+)"/i);
  const followersLink = html.match(new RegExp(
    `<a\\b[^>]*href="https://github\\.com/${username.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\?tab=followers"[^>]*>([\\s\\S]*?)<\\/a>`,
    "i",
  ));
  const followers = followersLink?.[1].match(/class="text-bold[^"]*"[^>]*>([\d,]+)/i);
  const description = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const repositoryCount = description?.[1].match(/has\s+([\d,]+)\s+repositories available/i);
  const avatarTag = html.match(/<img\b[^>]*class="[^"]*\bavatar\b[^"]*"[^>]*>/i);
  const avatar = avatarTag?.[0].match(/\bsrc="([^"]+)"/i);

  if (!fullName || !location || !followersLink || !repositoryCount) {
    throw new Error("GitHub profile page did not contain the expected public profile details.");
  }

  return {
    name: stripHtml(fullName?.[1]) || username,
    location: stripHtml(location?.[1]) || "",
    avatar_url: avatar?.[1] || "",
    followers: Number(followers?.[1].replace(/,/g, "") || 0),
    public_repos: Number(repositoryCount?.[1].replace(/,/g, "") || 0),
  };
}

async function githubHtmlRepositories() {
  const html = await githubPage(`/${encodeURIComponent(username)}?tab=repositories`);
  const repositories = [];

  for (const match of html.matchAll(/<a\b[^>]*itemprop="name codeRepository"[^>]*>[\s\S]*?<\/a>/gi)) {
    const href = match[0].match(/\bhref="\/([^/"?]+)\/([^/"?]+)"/i);
    if (!href || href[1].toLowerCase() !== username.toLowerCase()) continue;

    const start = html.lastIndexOf("<li", match.index);
    const end = html.indexOf("</li>", match.index);
    if (start < 0 || end < 0) continue;
    const card = html.slice(start, end);
    const repoName = stripHtml(match[0].replace(/^.*?>/, "").replace(/<\/a>.*$/, ""));
    const language = card.match(/itemprop="programmingLanguage"[^>]*>([\s\S]*?)<\/span>/i);
    const updatedAt = card.match(/<relative-time\b[^>]*datetime="([^"]+)"/i);
    const description = card.match(/itemprop="description"[^>]*>([\s\S]*?)<\/p>/i);

    repositories.push({
      id: href[2],
      name: repoName,
      description: stripHtml(description?.[1]) || "",
      language: stripHtml(language?.[1]) || null,
      url: `https://github.com/${username}/${href[2]}`,
      stars: null,
      updatedAt: updatedAt?.[1] || null,
    });
  }

  if (repositories.length === 0) {
    throw new Error("GitHub repositories page did not contain any public repositories.");
  }

  return repositories;
}

async function addRepositoryStars(repositories) {
  return Promise.all(repositories.map(async (repository) => {
    const html = await githubPage(`/${encodeURIComponent(username)}/${encodeURIComponent(repository.name)}`);
    const stars = html.match(/"stargazerCount"\s*:\s*(\d+)/);
    return { ...repository, stars: stars ? Number(stars[1]) : null };
  }));
}

async function githubHtmlContributions() {
  const html = await githubPage(`/users/${encodeURIComponent(username)}/contributions`);
  const days = [];

  for (const match of html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*\bdata-level="(\d+)"[^>]*><\/td>\s*<tool-tip\b[^>]*>([\s\S]*?)<\/tool-tip>/gi)) {
    const count = stripHtml(match[3]).match(/(\d+)\s+contributions?/i);
    days.push({
      id: match[1],
      type: "ContributionDay",
      repository: username,
      summary: `${count?.[1] || 0} contributions`,
      count: Number(count?.[1] || 0),
      level: Number(match[2]),
      url: `https://github.com/${username}`,
      createdAt: `${match[1]}T12:00:00.000Z`,
    });
  }

  if (days.length === 0) {
    throw new Error("GitHub contribution page did not contain any calendar days.");
  }

  return days;
}

app.get("/api/profile", async (_request, response) => {
  try {
    response.json(parseGitHubProfile(await githubPage(`/${encodeURIComponent(username)}`)));
  } catch (pageError) {
    try {
      console.warn("GitHub public profile page unavailable; using its API:", pageError.message);
      response.json(await githubRequest(`/users/${encodeURIComponent(username)}`));
    } catch (error) {
      console.error("Could not load the GitHub profile:", error.message);
      response.status(502).json({ error: "GitHub profile is temporarily unavailable. Please try again shortly." });
    }
  }
});

app.get("/api/overview", async (_request, response) => {
  try {
    const [profilePage, repositories] = await Promise.all([
      githubPage(`/${encodeURIComponent(username)}`),
      githubHtmlRepositories(),
    ]);
    const profile = parseGitHubProfile(profilePage);
    const starredRepositories = await addRepositoryStars(repositories);
    const totalStars = starredRepositories.every((repository) => repository.stars !== null)
      ? starredRepositories.reduce((total, repository) => total + repository.stars, 0)
      : null;
    response.json({
      publicRepositories: profile.public_repos,
      followers: profile.followers,
      totalStars,
    });
  } catch (pageError) {
    try {
      console.warn("GitHub public overview unavailable; using its API:", pageError.message);
      const [profile, repositories] = await Promise.all([
        githubRequest(`/users/${encodeURIComponent(username)}`),
        githubRequest(`/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`),
      ]);
      response.json({
        publicRepositories: profile.public_repos,
        followers: profile.followers,
        totalStars: repositories.reduce((total, repository) => total + repository.stargazers_count, 0),
      });
    } catch (error) {
      console.error("Could not load GitHub overview:", error.message);
      response.status(502).json({ error: "GitHub overview is temporarily unavailable. Please try again shortly." });
    }
  }
});

app.get("/api/projects", async (_request, response) => {
  try {
    const repositories = await addRepositoryStars(await githubHtmlRepositories());
    response.json(repositories.filter((repository) => repository.name.toLowerCase() !== username.toLowerCase()));
  } catch (pageError) {
    try {
      console.warn("GitHub public repositories page unavailable; using its API:", pageError.message);
      const repositories = await githubRequest(`/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`);
    response.json(
      repositories
        .filter((repository) => !repository.fork && repository.name !== username)
        .sort((left, right) => new Date(right.updated_at) - new Date(left.updated_at))
        .map((repository) => ({
          id: repository.id,
          name: repository.name,
          description: repository.description,
          language: repository.language,
          url: repository.html_url,
          stars: repository.stargazers_count,
          updatedAt: repository.updated_at,
        })),
    );
    } catch (error) {
      console.error("Could not load GitHub repositories:", error.message);
      response.status(502).json({ error: "GitHub projects are temporarily unavailable. Please try again shortly." });
    }
  }
});

app.get("/api/activity", async (_request, response) => {
  try {
    response.json(await githubHtmlContributions());
  } catch (error) {
    console.error("Could not load GitHub activity:", error.message);
    response.status(502).json({ error: "GitHub activity is temporarily unavailable. Please try again shortly." });
  }
});

app.post("/api/contact", async (request, response) => {
  const { name, email, message } = request.body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
    !message.trim() ||
    name.trim().length > 80 ||
    email.trim().length > 254 ||
    message.trim().length > 3000
  ) {
    response.status(400).json({ error: "Enter a valid name, email address, and message (up to 3,000 characters)." });
    return;
  }

  if (!mailTransport) {
    response.status(503).json({ error: "Email delivery is not configured. Add GMAIL_USER and GMAIL_APP_PASSWORD to the server environment." });
    return;
  }

  try {
    await mailTransport.sendMail({
      from: { name: "Mudabbir Ali Portfolio", address: gmailUser },
      to: contactEmail,
      replyTo: { name: name.trim(), address: email.trim() },
      subject: `Portfolio message from ${name.trim().replace(/[\r\n]/g, " ")}`,
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    });

    let responseMessage = "Thanks for reaching out. Your message has been emailed to Mudabbir.";
    if (mongoose.connection.readyState === 1) {
      try {
        await Message.create({ name: name.trim(), email: email.trim(), message: message.trim() });
      } catch (error) {
        console.error("Email was delivered, but the contact message could not be archived:", error.message);
        responseMessage = "Your email was sent successfully, but could not be archived in the database.";
      }
    }

    response.status(201).json({ message: responseMessage });
  } catch (error) {
    console.error("Could not send contact email:", error.message);
    response.status(502).json({ error: "Your email could not be sent. Please check the server email settings and try again." });
  }
});

if (process.env.NODE_ENV === "production" && !process.env.VERCEL) {
  const buildDirectory = path.join(rootDirectory, "dist");
  app.use(express.static(buildDirectory));
  app.get("*", (_request, response) => response.sendFile(path.join(buildDirectory, "index.html")));
}

if (process.env.MONGODB_URI) {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB.");
  } catch (error) {
    console.error("Could not connect to MongoDB:", error.message);
  }
} else {
  console.warn("MONGODB_URI is not set; contact email will work, but messages will not be archived.");
}

if (!mailTransport) {
  console.warn("GMAIL_USER and GMAIL_APP_PASSWORD are not set; contact email delivery is disabled.");
}

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Portfolio API listening on http://localhost:${port}`);
  });
}

export default app;
