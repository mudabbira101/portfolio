import { useEffect, useRef, useState } from "react";

const profileLinks = {
  github: "https://github.com/mudabbira101",
  linkedin: "https://www.linkedin.com/in/mudabbir-ali-6bb241404/",
  email: "mudabbira101@gmail.com",
  phone: "+923185430324",
  whatsapp: "https://wa.me/923185430324",
  cv: "/Mudabbir_Ali_CV.pdf",
};

const skillGroups = [
  { title: "Mobile", number: "01", skills: ["Flutter", "Dart", "Firebase", "State management", "Responsive UI/UX", "REST APIs"] },
  { title: "Frontend", number: "02", skills: ["React.js", "JavaScript", "HTML5", "CSS3"] },
  { title: "Backend & data", number: "03", skills: ["Node.js", "Express.js", "MongoDB", "Cloud Firestore"] },
  { title: "Tools", number: "04", skills: ["Git", "GitHub", "VS Code", "Android Studio"] },
];
const skillCount = skillGroups.reduce((total, group) => total + group.skills.length, 0);

const cvProjects = [
  {
    name: "FandomVerse Pocket Edition",
    category: "Flutter · Dart · Firebase",
    summary: "A pocket app for pop-culture fans to discover content, follow series, and explore media feeds.",
  },
  {
    name: "Event Ease",
    category: "Flutter · Dart · Firebase",
    summary: "An event-booking app for registration, scheduling, and live updates, backed by Firestore.",
  },
  {
    name: "LaptopHarbor",
    category: "Flutter · Dart · Firebase",
    summary: "An e-commerce app with a product catalogue, laptop specifications, and a dynamic cart.",
  },
  {
    name: "Pakistan Sign Language Translator",
    category: "Flutter · Python · MediaPipe · TensorFlow",
    summary: "An in-progress app aiming to translate Pakistani sign language into Urdu and English.",
  },
  {
    name: "Hotel Management System",
    category: "MERN stack",
    summary: "A hotel workflow concept covering bookings, billing, housekeeping, and role-based access.",
  },
];

const buildNotes = [
  {
    number: "01",
    category: "MOBILE · FLUTTER",
    title: "Making a small screen feel like a whole universe.",
    text: "FandomVerse Pocket Edition brings together series discovery and media feeds. The project is a practical exercise in clear navigation, loading content cleanly, and keeping a mobile interface lightweight.",
  },
  {
    number: "02",
    category: "FIREBASE · PRODUCT FLOWS",
    title: "Taking an event from discovery to booking.",
    text: "For Event Ease, the focus is on a connected user journey: register for events, see their schedules, and get timely updates, with Firestore supporting the data behind the experience.",
  },
  {
    number: "03",
    category: "AI · ACCESSIBILITY",
    title: "Exploring sign-language translation for Pakistan.",
    text: "An in-progress Pakistan Sign Language project explores a Flutter front end and a Python recognition backend using MediaPipe and TensorFlow, with Urdu and English as the target languages.",
  },
];

const repoDescriptions = {
  "courier-management-system": "A courier and shipment management system with customer, agent, and admin workflows.",
  "electronic-store": "An online electronics shop with product browsing, cart management, and checkout flows.",
  eventeast: "An event-management project; the CV describes booking, scheduling, and Firestore-backed updates.",
  "greetings-project": "A digital greeting-card platform for discovering and sharing personalized cards.",
  "historical-places": "A responsive travel and culture website exploring historic places across regions.",
  pakistansignlanguage: "A Pakistan Sign Language translation project. The CV marks the AI-assisted mobile project as in progress.",
};

const repoProjectDetails = {
  portfolio: { title: "Mudabbir Ali Portfolio", image: "/project-previews/portfolio.webp" },
  "courier-management-system": { title: "SwiftShip — Courier Management", image: "/project-previews/courier-management.webp" },
  "electronic-store": { title: "Electronic Store", image: "/project-previews/electronic-store.webp" },
  eventeast: { title: "EventEast — Event Management", image: "/project-previews/eventeast.webp" },
  "greetings-project": { title: "E-Greetings — Digital Cards", image: "/project-previews/greetings-project.webp" },
  "historical-places": { title: "Historical Places Explorer", image: "/project-previews/historical.webp" },
  pakistansignlanguage: { title: "Pakistan Sign Language Translator", image: "/project-previews/pakistan-sign-language.jpg" },
};

function ArrowIcon({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M10 3.5v9m0 0 3.5-3.5M10 12.5 6.5 9M4 13.5v2A1.5 1.5 0 0 0 5.5 17h9a1.5 1.5 0 0 0 1.5-1.5v-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .9a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.53v-2.09c-3.1.68-3.76-1.31-3.76-1.31-.5-1.3-1.24-1.65-1.24-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.63 1.2 3.27.92.1-.72.39-1.2.71-1.48-2.48-.28-5.08-1.24-5.08-5.53 0-1.22.44-2.22 1.15-3.01-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.79 1.15 1.79 1.15 3.01 0 4.3-2.6 5.24-5.09 5.51.4.35.76 1.02.76 2.06v3.06c0 .29.2.63.77.52A11.2 11.2 0 0 0 12 .9Z" />
    </svg>
  );
}

function AssistantIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 96 112" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle className="assistant-icon-orbit" cx="48" cy="56" r="37" />
      <path d="M48 15v9" />
      <circle className="assistant-icon-signal" cx="48" cy="12" r="3" />
      <circle className="assistant-icon-signal assistant-icon-signal-small" cx="59" cy="8" r="2" />
      <rect x="12" y="43" width="8" height="22" rx="4" />
      <rect x="76" y="43" width="8" height="22" rx="4" />
      <rect x="22" y="30" width="52" height="44" rx="12" />
      <rect className="assistant-icon-screen" x="30" y="39" width="36" height="25" rx="7" />
      <circle className="assistant-icon-eye" cx="41" cy="51" r="3" />
      <circle className="assistant-icon-eye" cx="55" cy="51" r="3" />
      <rect x="32" y="78" width="32" height="24" rx="8" />
      <path d="M39 78v-4h18v4" />
      <circle className="assistant-icon-core" cx="48" cy="89" r="3" />
      <path d="M37 106h22" />
    </svg>
  );
}

function SectionHeading({ eyebrow, title, accent, description, id, className = "" }) {
  return (
    <div className={`section-heading${className ? ` ${className}` : ""}`}>
      <div className="section-kicker"><span>{eyebrow}</span></div>
      <h2 id={id}>{title} {accent && <em>{accent}</em>}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function getActivityCalendar(events) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const oldestEvent = events.reduce((oldest, event) => {
    const date = new Date(event.createdAt);
    if (Number.isNaN(date.getTime())) return oldest;
    date.setHours(0, 0, 0, 0);
    return !oldest || date < oldest ? date : oldest;
  }, null);
  const start = oldestEvent || new Date(today);
  if (!oldestEvent) start.setDate(today.getDate() - today.getDay() - 52 * 7);
  start.setDate(start.getDate() - start.getDay());
  const dateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const countsByDate = new Map();
  const levelsByDate = new Map();

  events.forEach((event) => {
    const date = new Date(event.createdAt);
    if (Number.isNaN(date.getTime())) return;
    date.setHours(0, 0, 0, 0);
    if (date < start || date > today) return;
    const key = dateKey(date);
    countsByDate.set(key, (countsByDate.get(key) ?? 0) + (event.count ?? 1));
    if (event.level !== undefined) levelsByDate.set(key, event.level);
  });

  const weeks = Array.from({ length: 53 }, (_, weekIndex) =>
    Array.from({ length: 7 }, (_, dayIndex) => {
      const date = new Date(start);
      date.setDate(start.getDate() + weekIndex * 7 + dayIndex);
      const key = dateKey(date);
      return { date, count: countsByDate.get(key) ?? 0, level: levelsByDate.get(key), available: date <= today };
    }),
  );
  const monthMarkers = weeks.reduce((markers, week, index) => {
    if (index === 0 || week[0].date.getMonth() !== weeks[index - 1][0].date.getMonth()) {
      markers.push({
        label: new Intl.DateTimeFormat("en", { month: "short" }).format(week[0].date),
        index,
      });
    }
    return markers;
  }, []);

  return {
    weeks,
    monthMarkers,
    activeDays: Array.from(countsByDate.values()).filter((count) => count > 0).length,
    totalEvents: Array.from(countsByDate.values()).reduce((total, count) => total + count, 0),
  };
}

function ActivityMetricIcon({ type }) {
  const paths = {
    repositories: <><path d="M4.5 6.5h6l2 2h7v9h-15z" /><path d="M4.5 6.5v-2h6l2 2" /></>,
    stars: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
    followers: <><path d="M16 20v-1.6a3.4 3.4 0 0 0-3.4-3.4H7.4A3.4 3.4 0 0 0 4 18.4V20" /><circle cx="10" cy="7" r="3.5" /><path d="M17 11a3.5 3.5 0 0 0 0-7m3 16v-1.6a3.4 3.4 0 0 0-2.5-3.3" /></>,
    active: <path d="M13.5 3.5c.4 3.1-2.2 4.2-2.2 6.5 0 1.1.8 1.9 1.8 1.9 1.4 0 2.4-1.2 2.4-2.8 2.1 1.8 3.5 4.2 3.5 6.5a7 7 0 0 1-14 0c0-3.4 2.1-6.3 5.5-8.8-.2 2.6.7 3.5 1.8 3.8-.4-2.7.7-5 1.2-7.1Z" />,
    languages: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {paths[type]}
    </svg>
  );
}

function ProfilePortrait({ profile }) {
  const [localImageFailed, setLocalImageFailed] = useState(false);
  const [profileImageFailed, setProfileImageFailed] = useState(false);

  useEffect(() => {
    setLocalImageFailed(false);
    setProfileImageFailed(false);
  }, [profile?.avatar_url]);

  const portraitUrl = localImageFailed ? profile?.avatar_url : "/mudabbir-avatar.webp";

  return (
    <div className="portrait-frame">
      {portraitUrl && !profileImageFailed ? (
        <img
          src={portraitUrl}
          alt="Mudabbir Ali"
          onError={() => {
            if (localImageFailed) setProfileImageFailed(true);
            else setLocalImageFailed(true);
          }}
        />
      ) : (
        <div className="portrait-fallback" aria-label="Mudabbir Ali">
          <span>M</span><span>A.</span>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  const slug = project.name.toLowerCase();
  const projectDetails = repoProjectDetails[slug];
  const projectName = projectDetails?.title || project.name.replaceAll("-", " ");
  const description = repoDescriptions[slug] || project.description;
  const [previewFailed, setPreviewFailed] = useState(false);

  return (
    <article className="repo-card">
      {projectDetails?.image && !previewFailed ? (
        <div className="repo-preview">
          <img
            src={projectDetails.image}
            alt={`${projectName} project image`}
            loading="lazy"
            decoding="async"
            onError={() => setPreviewFailed(true)}
          />
          <span>FROM THE PROJECT</span>
        </div>
      ) : (
        <div className="repo-preview repo-preview-fallback" aria-hidden="true"><GithubIcon /></div>
      )}
      <div className="repo-card-content">
        <div className="repo-card-top">
          <span className="repo-symbol"><GithubIcon /></span>
          <span className="repo-language"><i />{project.language || "OPEN SOURCE"}</span>
        </div>
        <h3>{projectName}</h3>
        <p>{description || "A project built through hands-on experimentation."}</p>
        <div className="repo-card-bottom">
          <span>{project.stars} {project.stars === 1 ? "STAR" : "STARS"}</span>
          <a href={project.url} target="_blank" rel="noreferrer" aria-label={`View ${projectName} on GitHub`}>
            OPEN REPOSITORY <ArrowIcon diagonal />
          </a>
        </div>
      </div>
    </article>
  );
}

const suggestedQuestions = [
  { label: "30s Pitch", icon: "ϟ", question: "Give me a 30-second pitch about Mudabbir" },
  { label: "Top Projects", icon: "↗", question: "Tell me about his projects" },
  { label: "Tech Stack", icon: "⌘", question: "What skills does Mudabbir have?" },
  { label: "Hire Mudabbir", icon: "+", question: "Is Mudabbir available for a job or collaboration?" },
  { label: "Direct Contact", icon: "↗", question: "How can I contact him?" },
];

function getAssistantReply(question) {
  const input = question.toLowerCase().replace(/[?!.,]/g, " ").trim();
  const romanUrdu = /\b(kya|hai|hain|ho|ka|ki|ke|batao|btao|kon|kahan|kaise|karu|karun|karein|karo|karen|karna|krna|parhai|taleem|rabta|mujhe|ap|aap|apka|apki|iska|iski|uska|uski)\b/.test(input);
  const answer = (english, urdu) => romanUrdu ? urdu : english;

  if (/^(hi|hello|hey|salam|assalam|aoa)\b/.test(input)) {
    return answer(
      "Hi! I can help you explore Mudabbir's profile. Ask me about his projects, skills, education, CV, or contact details.",
      "Salam! Main Mudabbir ke projects, skills, taleem, CV ya contact details ke baare mein bata sakta hoon. Kuch bhi poochhein."
    );
  }
  if (/30.?s|30 seconds|pitch/.test(input)) {
    return answer(
      "Mudabbir Ali is a Karachi-based Flutter and mobile app developer, studying Software Engineering at Aptech. He builds practical mobile and web projects with Flutter, Firebase, React, and the MERN stack.",
      "Mudabbir Ali Karachi mein Flutter aur mobile app developer hain aur Aptech mein Software Engineering parh rahe hain. Woh Flutter, Firebase, React aur MERN stack se practical mobile aur web projects banate hain."
    );
  }
  if (/\b(who|name|yourself|introduce|kon|kaun|profile|role|profession)\b|what does (he|mudabbir) do|about (yourself|himself|this portfolio)|(about (mudabbir|him|me))$/.test(input) && !/\b(contact|email|phone|linkedin)\b/.test(input)) {
    return answer(
      "Mudabbir Ali is a Flutter and mobile app developer based in Karachi, Pakistan. He is also learning full-stack web development with the MERN stack.",
      "Mudabbir Ali Karachi, Pakistan mein rehte hain aur Flutter/mobile app developer hain. Woh MERN stack ke saath full-stack web development bhi seekh rahe hain."
    );
  }
  if (/skill|stack|technolog|language|developer|flutter|react|node|python|firebase|dart|mongo|api|maharat/.test(input)) {
    return answer(
      "His toolkit includes Flutter, Dart, Firebase, React.js, JavaScript, HTML, CSS, Node.js, Express, MongoDB, Cloud Firestore, and REST APIs. He also uses Git, GitHub, VS Code, and Android Studio.",
      "Unki skills mein Flutter, Dart, Firebase, React.js, JavaScript, HTML, CSS, Node.js, Express, MongoDB, Cloud Firestore aur REST APIs shamil hain. Woh Git, GitHub, VS Code aur Android Studio bhi use karte hain."
    );
  }
  if (/educat|study|college|aptech|school|degree|parhai|taleem|parh|kahan.*(study|parh)/.test(input)) {
    return answer(
      "Mudabbir is studying Software Engineering at Aptech Shahrah-e-Faisal in Karachi. He completed Intermediate (2nd Year) at SM College and studied Matriculation in Computer Science at Pakistan Foundation School.",
      "Mudabbir Karachi ke Aptech Shahrah-e-Faisal mein Software Engineering parh rahe hain. Unhon ne SM College se Intermediate (2nd Year) kiya aur Pakistan Foundation School se Computer Science mein Matric ki."
    );
  }
  if (/fandom|event ?ease|eventeast|laptopharbor|sign.?language|hotel|courier|electronic.?store|historical|greetings/.test(input)) {
    if (/fandom/.test(input)) return "FandomVerse Pocket Edition is a Flutter, Dart, and Firebase app for pop-culture fans to discover series and explore media feeds.";
    if (/event ?ease|eventeast/.test(input)) return "Event Ease is a Flutter and Firebase event-booking app concept for registration, scheduling, and live updates. EventEast is also one of the public GitHub repositories.";
    if (/laptopharbor/.test(input)) return "LaptopHarbor is a Flutter and Firebase e-commerce app concept with a product catalogue, laptop specifications, and a dynamic cart.";
    if (/sign.?language/.test(input)) return "The Pakistan Sign Language Translator is an in-progress project exploring Flutter, Python, MediaPipe, and TensorFlow to translate sign language into Urdu and English.";
    if (/hotel/.test(input)) return "The Hotel Management System is a MERN-stack project concept covering bookings, billing, housekeeping, and role-based access.";
    return "That repository is part of Mudabbir's public GitHub portfolio. Open the Projects section to visit the repository and see its available details.";
  }
  if (/project|work|build|github|repo|portfolio|kaam/.test(input)) {
    return answer(
      "His CV highlights FandomVerse Pocket Edition, Event Ease, LaptopHarbor, a Pakistan Sign Language Translator (in progress), and a Hotel Management System. His public GitHub also includes EventEast, PakistanSignLanguage, Electronic-Store, Historical-Places, Courier-Management-System, and Greetings-Project.",
      "Unke CV mein FandomVerse Pocket Edition, Event Ease, LaptopHarbor, Pakistan Sign Language Translator (abhi ban raha hai), aur Hotel Management System shamil hain. GitHub par EventEast, PakistanSignLanguage, Electronic-Store, Historical-Places, Courier-Management-System aur Greetings-Project bhi hain."
    );
  }
  if (/experience|background|tajurba/.test(input)) {
    return answer(
      "Mudabbir describes his experience as project-based and hands-on: building and testing mobile projects while growing his full-stack skills. His CV has more detail on individual projects.",
      "Mudabbir ka tajurba project-based aur hands-on hai: woh mobile projects banate aur test karte hain, saath full-stack skills bhi behtar kar rahe hain. Mazeed tafseel unke CV mein hai."
    );
  }
  if (/cv|resume|download|curriculum|pdf/.test(input)) {
    return answer(
      "You can open or download Mudabbir's original PDF CV from the CV section. It also includes more details about his projects.",
      "Aap CV section se Mudabbir ka original PDF CV dekh ya download kar sakte hain. Us mein projects ki mazeed tafseel bhi hai."
    );
  }
  if (/karachi|location|where|city|kahan|reht|based|from/.test(input)) {
    return answer(
      "Mudabbir is based in Karachi, Pakistan.",
      "Mudabbir Karachi, Pakistan mein rehte hain."
    );
  }
  if (/available|availability|job|opportunit|collaborat|freelanc|hire/.test(input)) {
    return answer(
      "For opportunities or collaboration, contact Mudabbir directly by email at mudabbira101@gmail.com or WhatsApp at +92 318 5430324 to discuss availability.",
      "Job ya collaboration ke liye Mudabbir ko mudabbira101@gmail.com ya WhatsApp +92 318 5430324 par message karein aur availability poochhein."
    );
  }
  if (/contact|email|phone|whatsapp|linkedin|reach|number|rabta|call/.test(input)) {
    return answer(
      "Email: mudabbira101@gmail.com · Phone/WhatsApp: +92 318 5430324 · LinkedIn: linkedin.com/in/mudabbir-ali-6bb241404.",
      "Email: mudabbira101@gmail.com · Phone/WhatsApp: +92 318 5430324 · LinkedIn: linkedin.com/in/mudabbir-ali-6bb241404."
    );
  }
  if (/detail|bio|summary|apne bare|apni detail|mudabbir ki|full profile/.test(input)) {
    return answer(
      "Mudabbir Ali is a Karachi-based Flutter and mobile app developer, studying Software Engineering at Aptech Shahrah-e-Faisal. He works with Dart, Firebase, React, and the MERN stack; his CV and Projects section have more information. Email: mudabbira101@gmail.com.",
      "Mudabbir Ali Karachi mein Flutter/mobile app developer hain aur Aptech Shahrah-e-Faisal mein Software Engineering parh rahe hain. Woh Dart, Firebase, React aur MERN stack par kaam karte hain. Mazeed tafseel CV aur Projects section mein hai. Email: mudabbira101@gmail.com."
    );
  }
  return answer(
    "I can answer questions about Mudabbir's skills, projects, education, CV, location, and contact details. Try one of the suggested questions below.",
    "Main Mudabbir ki skills, projects, taleem, CV, location aur contact details ke baare mein bata sakta hoon. Neeche diye gaye sawalon mein se koi poochhein."
  );
}

export default function App() {
  const [profile, setProfile] = useState(null);
  const [overview, setOverview] = useState(null);
  const [projects, setProjects] = useState([]);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileError, setProfileError] = useState("");
  const [overviewError, setOverviewError] = useState("");
  const [projectsError, setProjectsError] = useState("");
  const [activityError, setActivityError] = useState("");
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("mudabbir-theme-v3");
    return savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);
  const cvDialogRef = useRef(null);
  const tiltRootRef = useRef(null);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", text: "Hi! I'm Mudabbir's portfolio guide. Ask me about his skills, projects, education, CV, or contact details." },
  ]);
  const chatMessagesRef = useRef(null);
  const [formState, setFormState] = useState({ status: "idle", message: "" });

  useEffect(() => {
    const messageList = chatMessagesRef.current;
    if (chatOpen && messageList) {
      messageList.scrollTop = messageList.scrollHeight;
    }
  }, [chatMessages, chatOpen]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("mudabbir-theme-v3", theme);
  }, [theme]);

  useEffect(() => {
    const dialog = cvDialogRef.current;
    if (!dialog) return;
    if (cvPreviewOpen && !dialog.open) dialog.showModal();
    if (!cvPreviewOpen && dialog.open) dialog.close();
  }, [cvPreviewOpen]);

  useEffect(() => {
    const root = tiltRootRef.current;
    const supportsTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!root || !supportsTilt || prefersReducedMotion) return;

    const tiltSelector = ".repo-card, .skill-card, .activity-metric, .activity-detail-card, .build-note, .education-layout, .fact-card, .portrait-frame";
    let activeCard = null;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const clearTilt = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      activeCard?.classList.remove("is-tilting");
      activeCard?.style.removeProperty("--tilt-x");
      activeCard?.style.removeProperty("--tilt-y");
      activeCard = null;
    };

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse") return;
      const card = event.target instanceof Element ? event.target.closest(tiltSelector) : null;
      if (!card || !root.contains(card)) {
        clearTilt();
        return;
      }

      if (activeCard !== card) {
        clearTilt();
        activeCard = card;
        activeCard.classList.add("is-tilting");
      }

      const bounds = card.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 5;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * -5;
      if (!frame) {
        frame = requestAnimationFrame(() => {
          activeCard?.style.setProperty("--tilt-x", `${pointerY}deg`);
          activeCard?.style.setProperty("--tilt-y", `${pointerX}deg`);
          frame = 0;
        });
      }
    };

    root.addEventListener("pointermove", handlePointerMove, { passive: true });
    root.addEventListener("pointerleave", clearTilt);
    return () => {
      root.removeEventListener("pointermove", handlePointerMove);
      root.removeEventListener("pointerleave", clearTilt);
      clearTilt();
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const revealSections = document.querySelectorAll("main > section:not(.hero)");
    const revealVisibleSections = () => {
      revealSections.forEach((section) => {
        if (section.classList.contains("is-in-view")) return;
        const bounds = section.getBoundingClientRect();
        if (bounds.top < window.innerHeight * 0.9 && bounds.bottom > 0) {
          section.classList.add("is-in-view");
        }
      });
    };
    const updateProgress = () => {
      revealVisibleSections();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) * 100 : 0);

        const currentSection = navigation
          .map(([, hash]) => document.querySelector(hash))
          .filter((section) => section && section.getBoundingClientRect().top <= 150)
          .at(-1);
        if (currentSection) setActiveSection(currentSection.id);
      });
    };

    updateProgress();
    window.addEventListener("pageshow", revealVisibleSections);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pageshow", revealVisibleSections);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    let active = true;
    const load = async (path) => {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`${path} returned ${response.status}`);
      return response.json();
    };

    Promise.allSettled([
      load("/api/profile"),
      load("/api/overview"),
      load("/api/projects"),
      load("/api/activity"),
    ]).then(([profileResult, overviewResult, projectsResult, activityResult]) => {
      if (!active) return;
      if (profileResult.status === "fulfilled") setProfile(profileResult.value);
      else setProfileError("Live GitHub profile details are temporarily unavailable.");
      if (overviewResult.status === "fulfilled") setOverview(overviewResult.value);
      else {
        console.error("Could not load GitHub overview:", overviewResult.reason);
        setOverviewError("Live GitHub statistics are temporarily unavailable.");
      }
      if (projectsResult.status === "fulfilled") setProjects(projectsResult.value);
      else setProjectsError("GitHub projects are temporarily unavailable. Please try again later.");
      if (activityResult.status === "fulfilled") setActivity(activityResult.value);
      else setActivityError("Recent GitHub activity is temporarily unavailable. Please try again later.");
      setLoading(false);
    }).catch((error) => {
      if (!active) return;
      console.error("Could not load GitHub portfolio data:", error);
      setProfileError("Live GitHub profile details are temporarily unavailable.");
      setOverviewError("Live GitHub statistics are temporarily unavailable.");
      setProjectsError("GitHub projects are temporarily unavailable. Please try again later.");
      setActivityError("Recent GitHub activity is temporarily unavailable. Please try again later.");
      setLoading(false);
    });

    return () => { active = false; };
  }, []);

  function sendAssistantQuestion(question) {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) return;
    setChatMessages((messages) => [
      ...messages,
      { role: "user", text: trimmedQuestion },
      { role: "assistant", text: getAssistantReply(trimmedQuestion) },
    ]);
    setChatInput("");
  }

  function handleAssistantSubmit(event) {
    event.preventDefault();
    sendAssistantQuestion(chatInput);
  }

  async function handleContactSubmit(event) {
    event.preventDefault();
    setFormState({ status: "sending", message: "" });
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const result = await response.json();
      if (response.status === 503) {
        const subject = `Portfolio message from ${name}`;
        const body = `From: ${name} (${email})\n\n${message}`;
        const composeUrl = `https://mail.google.com/mail/?${new URLSearchParams({
          view: "cm",
          fs: "1",
          to: profileLinks.email,
          su: subject,
          body,
        })}`;
        setFormState({
          status: "draft",
          message: "Gmail sending isn't configured on this server yet. Open the prepared Gmail draft and press Send.",
          composeUrl,
        });
        return;
      }
      if (!response.ok) throw new Error(result.error || "Your message could not be sent.");
      form.reset();
      setFormState({ status: "sent", message: result.message });
    } catch (error) {
      if (error instanceof TypeError) {
        setFormState({ status: "error", message: "The message could not reach the email server. Please try again or email Mudabbir directly." });
        return;
      }
      setFormState({ status: "error", message: error.message });
    }
  }

  const navigation = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Education", "#education"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Activity", "#activity"],
    ["Experience", "#notes"],
    ["CV", "#resume"],
    ["Contact", "#contact"],
  ];
  const calendar = getActivityCalendar(activity);
  const activityStats = [
    { label: "Public repositories", value: overviewError ? "—" : (overview?.publicRepositories ?? 0), icon: "repositories" },
    { label: "Total stars", value: overviewError ? "—" : (overview?.totalStars ?? 0).toLocaleString("en"), icon: "stars" },
    { label: "Followers", value: overviewError ? "—" : (overview?.followers ?? 0), icon: "followers" },
    { label: "Languages", value: projectsError ? "—" : new Set(projects.map((project) => project.language).filter(Boolean)).size, icon: "languages" },
  ];
  const languageColors = ["#f05228", "#10c7b5", "#f0d419", "#8b5cf6", "#38bdf8"];
  const languageStats = Array.from(
    projects.reduce((counts, project) => {
      if (project.language) counts.set(project.language, (counts.get(project.language) ?? 0) + 1);
      return counts;
    }, new Map()),
  )
    .map(([name, count]) => ({ name, count, share: Math.round((count / projects.filter((project) => project.language).length) * 100) }))
    .sort((left, right) => right.count - left.count || left.name.localeCompare(right.name));
  const recentRepositories = [...projects]
    .sort((left, right) => new Date(right.updatedAt || 0) - new Date(left.updatedAt || 0))
    .slice(0, 4);

  return (
    <>
      <div className="reading-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      </div>
      <div className="site-shell" ref={tiltRootRef}>
        <header className="site-header">
          <a className="brand" href="#home" aria-label="Mudabbir Ali home"><span>ma</span><i>.</i></a>
          <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            {navigation.map(([label, href]) => (
              <a className={activeSection === href.slice(1) ? "nav-home" : ""} href={href} key={href} aria-current={activeSection === href.slice(1) ? "location" : undefined} onClick={() => { setMenuOpen(false); setActiveSection(href.slice(1)); }}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-controls">
            <button className="theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
              <span>{theme === "dark" ? "LIGHT" : "DARK"}</span>
              <i>{theme === "dark" ? "☼" : "◐"}</i>
            </button>
            <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
              <span /><span />
            </button>
          </div>
        </header>

        <main>
          <section className="hero" id="home">
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="eyebrow"><span className="status-light" /> MOBILE + WEB DEVELOPMENT <span className="eyebrow-divider">/</span> KARACHI, PK</p>
                <p className="hero-intro">FLUTTER MOBILE APP &amp; MERN STACK DEVELOPER</p>
                <h1>Hi, I&apos;m<br /><span>{profile?.name || "Mudabbir Ali"}</span><b>.</b></h1>
                <div className="role-strip"><span>FOCUS</span><strong>Mobile apps</strong><i /> <strong>Full-stack web</strong></div>
                <p className="hero-description">
                  I build cross-platform mobile apps and web experiences—turning ideas into clear, useful products with Flutter and the MERN stack.
                </p>
                <div className="hero-actions">
                  <a className="button button-lime" href="#projects">EXPLORE MY WORK <ArrowIcon /></a>
                  <button className="button button-outline" type="button" onClick={() => setCvPreviewOpen(true)}><span className="button-eye">◉</span> PREVIEW CV</button>
                  <a className="button button-quiet" href={profileLinks.cv} download="Mudabbir_Ali_CV.pdf"><DownloadIcon /> DOWNLOAD</a>
                </div>
                <div className="social-links" aria-label="Social profiles">
                  <a href={profileLinks.github} target="_blank" rel="noreferrer"><GithubIcon /><span>GitHub</span></a>
                  <a href={profileLinks.linkedin} target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span><span>LinkedIn</span></a>
                  <a href={`mailto:${profileLinks.email}`}><span className="social-at">@</span><span>Email</span></a>
                </div>
              </div>

              <div className="hero-visual">
                <div className="visual-grid" />
                <div className="hero-orbit" aria-hidden="true">
                  <span className="orbit-ring orbit-ring-primary"><i /></span>
                  <span className="orbit-ring orbit-ring-secondary"><i /></span>
                  <span className="orbit-ring orbit-ring-tertiary"><i /></span>
                </div>
                <ProfilePortrait profile={profile} />
                <span className="orbit-caption orbit-caption-mobile" aria-hidden="true">FLUTTER · DART</span>
                <span className="orbit-caption orbit-caption-web" aria-hidden="true">MERN · REACT</span>
              </div>
            </div>
            <div className="hero-bottom">
              <span>INDEPENDENTLY BUILT. ALWAYS ITERATING.</span>
              <a href="#about">SCROLL TO KNOW MORE <span>↓</span></a>
            </div>
          </section>

          <section className="about-section section-pad" id="about">
            <div className="about-constellation" aria-hidden="true">
              <svg viewBox="0 0 1200 650" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="about-network-line" x1="0" x2="1">
                    <stop stopColor="#7857ff" stopOpacity=".08" />
                    <stop offset=".5" stopColor="#32dfff" stopOpacity=".62" />
                    <stop offset="1" stopColor="#7857ff" stopOpacity=".12" />
                  </linearGradient>
                  <filter id="about-network-glow">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                  </filter>
                </defs>
                <g fill="none" stroke="url(#about-network-line)" strokeWidth="1.2">
                  <path d="M75 205 190 165 275 220 355 135 455 184 535 115 645 170 760 108 845 158 1000 95 1135 140" />
                  <path d="M40 355 155 315 255 360 365 285 470 342 570 275 695 340 805 260 930 315 1060 230 1170 280" />
                  <path d="M190 165 155 315M275 220 255 360M355 135 365 285M455 184 470 342M535 115 570 275M645 170 695 340M760 108 805 260M845 158 930 315M1000 95 1060 230" />
                  <path d="M320 465 425 405 525 455 625 390 740 448 845 390 950 440" />
                </g>
                <g className="about-network-nodes" fill="#55e4ff" filter="url(#about-network-glow)">
                  <circle cx="75" cy="205" r="3" /><circle cx="190" cy="165" r="4" /><circle cx="275" cy="220" r="3" />
                  <circle cx="355" cy="135" r="4" /><circle cx="455" cy="184" r="3" /><circle cx="535" cy="115" r="4" />
                  <circle cx="645" cy="170" r="3" /><circle cx="760" cy="108" r="4" /><circle cx="845" cy="158" r="3" />
                  <circle cx="1000" cy="95" r="4" /><circle cx="1135" cy="140" r="3" /><circle cx="155" cy="315" r="3" />
                  <circle cx="255" cy="360" r="4" /><circle cx="365" cy="285" r="3" /><circle cx="470" cy="342" r="4" />
                  <circle cx="570" cy="275" r="3" /><circle cx="695" cy="340" r="4" /><circle cx="805" cy="260" r="3" />
                  <circle cx="930" cy="315" r="4" /><circle cx="1060" cy="230" r="3" /><circle cx="425" cy="405" r="3" />
                  <circle cx="625" cy="390" r="4" /><circle cx="845" cy="390" r="3" />
                </g>
              </svg>
            </div>
            <SectionHeading eyebrow="ABOUT ME" title="Get To Know" accent="Me" id="about-title" className="about-heading" />
            <div className="about-layout">
              <div className="about-photo">
                <ProfilePortrait profile={profile} />
                <span className="about-photo-label">KARACHI, PAKISTAN</span>
              </div>
              <div className="about-copy">
                <h3 className="about-lead">Passionate <span>Flutter &amp; MERN Developer</span> based in Karachi</h3>
                <p>I&apos;m a Software Engineering student at Aptech Shahrah-e-Faisal, building a strong foundation in software development and problem-solving.</p>
                <p>Academic and personal projects have helped me explore mobile apps and web development. I&apos;m always eager to learn, build useful products, and collaborate with others.</p>
                <p>My goal is to create practical software that solves real problems and makes a meaningful difference.</p>
                <div className="about-stats" aria-label="Profile highlights">
                  <article className="about-stat">
                    <strong>{loading ? "…" : projectsError ? "—" : projects.length}</strong>
                    <span>PUBLIC PROJECTS</span>
                  </article>
                  <article className="about-stat">
                    <strong>{skillCount}</strong>
                    <span>SKILLS &amp; TOOLS</span>
                  </article>
                  <article className="about-stat">
                    <strong>{profile?.location?.split(",")[0] || "Karachi"}</strong>
                    <span>BASED IN PAKISTAN</span>
                  </article>
                </div>
                <div className="about-actions">
                  <a className="button button-lime" href={profileLinks.cv} download="Mudabbir_Ali_CV.pdf"><DownloadIcon /> DOWNLOAD CV</a>
                  <a className="button button-outline" href="#contact">LET&apos;S TALK <ArrowIcon /></a>
                </div>
                {profileError && <p className="data-notice" role="status">{profileError}</p>}
              </div>
            </div>
          </section>

          <section className="education-section section-pad" id="education">
            <SectionHeading eyebrow="CURRENTLY LEARNING" title="Building a solid" accent="foundation." id="education-title" />
            <div className="education-layout">
              <div className="education-stamp"><span>EDU</span><strong>01</strong><i>→</i></div>
              <div className="education-entry">
                <span className="education-status"><i /> IN PROGRESS</span>
                <h3>Software Engineering</h3>
                <p>Aptech Shahrah-e-Faisal</p>
                <span className="education-location">Karachi, Pakistan</span>
              </div>
              <div className="education-divider" />
              <div className="education-entry education-entry-secondary">
                <span className="education-status">PREVIOUS EDUCATION</span>
                <h3>Intermediate <span>(2nd Year)</span></h3>
                <p>SM College</p>
                <span className="education-location">Karachi, Pakistan</span>
              </div>
              <div className="education-entry education-entry-tertiary">
                <span className="education-status">MATRICULATION</span>
                <h3>Computer Science</h3>
                <p>Pakistan Foundation School</p>
                <span className="education-location">Karachi, Pakistan</span>
              </div>
              <p className="education-aside">Learning by building real projects—and building again, a little better.</p>
            </div>
          </section>

          <section className="skills-section section-pad" id="skills">
            <SectionHeading eyebrow="THE TOOLKIT" title="What I work" accent="with." description="Skills and tools from my CV—grouped by the kinds of things I build." id="skills-title" />
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.title}>
                  <div className="skill-card-head"><span>{group.number}</span><h3>{group.title}</h3><span>↗</span></div>
                  <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </article>
              ))}
            </div>
          </section>

          <section className="projects-section section-pad" id="projects">
            <SectionHeading eyebrow="FROM GITHUB" title="Work in" accent="progress." description="Public repositories, loaded live from my GitHub profile." id="projects-title" />
            {loading ? (
              <div className="data-loading" role="status">Connecting to GitHub…</div>
            ) : projectsError ? (
              <p className="data-notice" role="status">{projectsError}</p>
            ) : projects.length ? (
              <div className="repo-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
            ) : (
              <div className="empty-state">No public GitHub repositories to show right now. <a href={`${profileLinks.github}?tab=repositories`} target="_blank" rel="noreferrer">View GitHub instead <ArrowIcon diagonal /></a></div>
            )}
            <div className="repo-footer">
              <span>THE CV TELLS A LITTLE MORE</span>
              <p>FandomVerse · Event Ease · LaptopHarbor · Pakistan Sign Language Translator · Hotel Management System</p>
              <a href={profileLinks.cv} target="_blank" rel="noreferrer">SEE PROJECT DETAILS IN MY CV <ArrowIcon diagonal /></a>
            </div>
          </section>

          <section className="activity-section section-pad" id="activity">
            <SectionHeading eyebrow="GITHUB PROFILE" title="Open Source &" accent="Activity" description="Public repository, language, and contribution details from my GitHub profile." id="activity-title" />
            {loading ? (
              <div className="data-loading" role="status">Connecting to GitHub…</div>
            ) : (
              <div className="activity-dashboard">
                <div className="activity-terminal">
                  <div className="activity-terminal-title">
                    <span className="terminal-dot terminal-dot-red" />
                    <span className="terminal-dot terminal-dot-yellow" />
                    <span className="terminal-dot terminal-dot-green" />
                    <span className="activity-terminal-prompt">›_</span>
                    <strong>mudabbir@github-pulse:</strong>
                    <span>~/activity --stream-live</span>
                  </div>
                  <a href={profileLinks.github} target="_blank" rel="noreferrer">OPEN GITHUB <ArrowIcon diagonal /></a>
                </div>
                <div className="activity-metrics">
                  {activityStats.map((stat) => (
                    <article className="activity-metric" key={stat.label}>
                      <span className={`activity-metric-icon activity-metric-icon-${stat.icon}`}><ActivityMetricIcon type={stat.icon} /></span>
                      <div>
                        <span className="activity-metric-label">{stat.label}</span>
                        <strong>{stat.value}</strong>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="contribution-card">
                  <div className="contribution-card-heading">
                    <h3><span aria-hidden="true">⌁</span> Contribution Calendar</h3>
                    <span className={`contribution-live${activityError ? " is-unavailable" : ""}`}>
                      {activityError ? "ACTIVITY UNAVAILABLE" : "CONTRIBUTION HISTORY · LAST YEAR"}
                    </span>
                  </div>
                  {activityError ? (
                    <p className="contribution-notice" role="status">{activityError}</p>
                  ) : (
                    <>
                      <div className="contribution-months" aria-hidden="true">
                        {calendar.monthMarkers.map((month) => (
                          <span key={`${month.label}-${month.index}`} style={{ gridColumnStart: month.index + 1 }}>{month.label}</span>
                        ))}
                      </div>
                      <div className="contribution-grid" role="img" aria-label="GitHub contribution calendar for the last year">
                        {calendar.weeks.flatMap((week) => week.map(({ date, count, level: sourceLevel, available }) => {
                          const dateLabel = new Intl.DateTimeFormat("en", { weekday: "short", month: "short", day: "numeric" }).format(date);
                          const level = sourceLevel ?? (count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : 3);
                          const activityLabel = available
                            ? `${count} ${count === 1 ? "contribution" : "contributions"}`
                            : "Future date";
                          return (
                            <span
                              className={`contribution-day ${available ? `contribution-level-${level}` : "contribution-unavailable"}`}
                              key={date.toISOString()}
                              title={`${dateLabel}: ${activityLabel}`}
                              aria-label={`${dateLabel}: ${activityLabel}`}
                            />
                          );
                        }))}
                      </div>
                      <div className="contribution-footer">
                        <span>{calendar.totalEvents} contributions across {calendar.activeDays} active {calendar.activeDays === 1 ? "day" : "days"} · last year</span>
                        <span className="contribution-legend"><span>Less</span>{[0, 1, 2, 3, 4].map((level) => <i className={`contribution-day contribution-level-${level}`} key={level} />)}<span>More</span></span>
                      </div>
                    </>
                  )}
                  {overviewError ? <p className="contribution-notice" role="status">{overviewError}</p> : null}
                </div>
                <div className="activity-detail-grid">
                  <section className="activity-detail-card language-card" aria-labelledby="language-card-title">
                    <div className="activity-detail-heading">
                      <h3 id="language-card-title"><span aria-hidden="true">✣</span> Languages Across Public Repositories</h3>
                      <span className="activity-detail-meta">Public repository share</span>
                    </div>
                    {projectsError ? (
                      <p className="contribution-notice" role="status">Repository languages are temporarily unavailable.</p>
                    ) : languageStats.length ? (
                      <>
                        <div className="language-share-bar" aria-label="Repository language distribution">
                          {languageStats.map((language, index) => (
                            <span
                              key={language.name}
                              style={{ width: `${language.share}%`, background: languageColors[index % languageColors.length] }}
                              title={`${language.name}: ${language.share}%`}
                            />
                          ))}
                        </div>
                        <ul className="language-legend">
                          {languageStats.map((language, index) => (
                            <li key={language.name}>
                              <span><i style={{ background: languageColors[index % languageColors.length] }} />{language.name}</span>
                              <strong>{language.share}%</strong>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <p className="contribution-data-note">No language data is published for these repositories yet.</p>
                    )}
                  </section>
                  <section className="activity-detail-card recent-repositories-card" aria-labelledby="recent-repositories-title">
                    <div className="activity-detail-heading">
                      <h3 id="recent-repositories-title"><span aria-hidden="true">⑂</span> Recent Repository Activity</h3>
                      <span className="contribution-live">LATEST UPDATES</span>
                    </div>
                    {projectsError ? (
                      <p className="contribution-notice" role="status">Recent repository updates are temporarily unavailable.</p>
                    ) : recentRepositories.length ? (
                      <ol className="recent-repository-list">
                        {recentRepositories.map((repository) => (
                          <li key={repository.id}>
                            <a href={repository.url} target="_blank" rel="noreferrer">
                              <GithubIcon />
                              <span>{repository.name}</span>
                              <ArrowIcon diagonal />
                            </a>
                            <time dateTime={repository.updatedAt || undefined}>
                              {repository.updatedAt
                                ? new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(repository.updatedAt))
                                : "Date unavailable"}
                            </time>
                            <p>{repository.language || "Public repository"} · recently updated</p>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="contribution-data-note">No public repository updates are available yet.</p>
                    )}
                  </section>
                </div>
                <a className="activity-profile-link" href={profileLinks.github} target="_blank" rel="noreferrer">
                  <span><b>→</b> gh api users/{profileLinks.github.split("/").pop()}/repos?sort=pushed</span>
                  <strong>View Full GitHub Profile <ArrowIcon diagonal /></strong>
                </a>
              </div>
            )}
          </section>

          <section className="notes-section section-pad" id="notes">
            <SectionHeading eyebrow="PROJECT EXPERIENCE" title="Learning by" accent="building." description="A few project notes from academic and personal work—real practice, honest progress." id="notes-title" />
            <div className="notes-grid">
              {buildNotes.map((note) => (
                <article className="build-note" key={note.number}>
                  <div className="build-note-head"><span>{note.number} / PROJECT EXPERIENCE</span><span>{note.category}</span></div>
                  <h3>{note.title}</h3>
                  <details>
                    <summary>READ THE NOTE <span>+</span></summary>
                    <p>{note.text}</p>
                  </details>
                </article>
              ))}
            </div>
          </section>

          <section className="cv-section section-pad" id="resume">
            <SectionHeading eyebrow="CV & PROFESSIONAL PROFILE" title="View my CV." accent="Connect on LinkedIn." description="Download my CV or find me on LinkedIn." id="cv-title" />
            <div className="cv-actions">
              <button className="button button-outline" type="button" onClick={() => setCvPreviewOpen(true)}><span className="button-eye">◉</span> OPEN FULL CV</button>
              <a className="button button-lime" href={profileLinks.cv} download="Mudabbir_Ali_CV.pdf"><DownloadIcon /> DOWNLOAD PDF</a>
              <a className="button button-outline" href={profileLinks.linkedin} target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span> VIEW LINKEDIN <ArrowIcon diagonal /></a>
            </div>
          </section>

          <section className="contact-section section-pad" id="contact">
            <SectionHeading eyebrow="LET&apos;S MAKE SOMETHING" title="Have an idea?" accent="Say hello." description="For opportunities, collaboration, or just a good conversation." id="contact-title" />
            <div className="contact-grid">
              <div className="contact-direct">
                <a className="contact-channel" href={`mailto:${profileLinks.email}`}><span>EMAIL</span><strong>{profileLinks.email}</strong><ArrowIcon diagonal /></a>
                <a className="contact-channel" href={`tel:${profileLinks.phone}`}><span>PHONE</span><strong>+92 318 5430324</strong><ArrowIcon diagonal /></a>
                <a className="contact-channel" href={profileLinks.linkedin} target="_blank" rel="noreferrer"><span>LINKEDIN</span><strong>mudabbir-ali-6bb241404</strong><ArrowIcon diagonal /></a>
                <a className="whatsapp-link" href={`${profileLinks.whatsapp}?text=Hi%20Mudabbir%2C%20I%20saw%20your%20portfolio.`} target="_blank" rel="noreferrer"><span>WA</span> MESSAGE ON WHATSAPP <ArrowIcon diagonal /></a>
                <p className="contact-note">When Gmail is configured, messages are delivered directly to Mudabbir&apos;s inbox. Otherwise, the form prepares a Gmail draft for you to review and send.</p>
              </div>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <label>Your name<input name="name" type="text" placeholder="How should I call you?" maxLength="80" autoComplete="name" required /></label>
                <label>Email address<input name="email" type="email" placeholder="you@example.com" maxLength="254" autoComplete="email" required /></label>
                <label>Your message<textarea name="message" rows="4" placeholder="Tell me a little about it…" maxLength="3000" required /></label>
                <button className="button button-lime" type="submit" disabled={formState.status === "sending"}>
                  {formState.status === "sending" ? "SENDING…" : "SEND A MESSAGE"} <ArrowIcon />
                </button>
                {formState.message && (
                  <div className={`form-feedback ${formState.status}`} role="status">
                    <p>{formState.message}</p>
                    {formState.composeUrl && <a className="gmail-draft-link" href={formState.composeUrl} target="_blank" rel="noreferrer">OPEN GMAIL DRAFT <ArrowIcon diagonal /></a>}
                  </div>
                )}
              </form>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <a className="brand" href="#home">ma<i>.</i></a>
          <span>MADE IN KARACHI, PAKISTAN</span>
          <span>© {new Date().getFullYear()} MUDABBIR ALI</span>
          <a href={profileLinks.github} target="_blank" rel="noreferrer">GITHUB <ArrowIcon diagonal /></a>
        </footer>
      </div>

      <a className="floating-whatsapp" href={`${profileLinks.whatsapp}?text=Hi%20Mudabbir%2C%20I%20saw%20your%20portfolio.`} target="_blank" rel="noreferrer" aria-label="Message Mudabbir on WhatsApp">
        <span>WA</span><b>LET&apos;S CONNECT</b>
      </a>

      <dialog
        className="cv-preview-dialog"
        ref={cvDialogRef}
        aria-labelledby="cv-preview-title"
        onClose={() => setCvPreviewOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setCvPreviewOpen(false);
        }}
      >
        <div className="cv-preview-header">
          <h2 id="cv-preview-title">Mudabbir Ali — CV</h2>
          <div>
            <a className="button button-quiet" href={profileLinks.cv} download="Mudabbir_Ali_CV.pdf"><DownloadIcon /> DOWNLOAD PDF</a>
            <button className="cv-preview-close" type="button" aria-label="Close CV preview" onClick={() => setCvPreviewOpen(false)}>×</button>
          </div>
        </div>
        <iframe src={`${profileLinks.cv}#toolbar=1&zoom=page-width`} title="Mudabbir Ali CV preview" />
      </dialog>

      <aside className={`assistant-widget${chatOpen ? " assistant-open" : ""}`} aria-label="Portfolio helper">
        {chatOpen && (
          <div className="assistant-panel">
            <div className="assistant-heading">
              <div className="assistant-identity">
                <span className="assistant-brand-mark">ma</span>
                <span className="assistant-identity-copy">
                  <strong>Mudabbir Ali <span className="assistant-verified" aria-label="Portfolio assistant">✓</span></strong>
                  <span><i className="assistant-light" /> Interactive Portfolio Assistant</span>
                </span>
              </div>
              <button type="button" aria-label="Close portfolio guide" onClick={() => setChatOpen(false)}>×</button>
            </div>
            <div className="assistant-messages" ref={chatMessagesRef} aria-live="polite">
              {chatMessages.map((message, index) => (
                <div className={`assistant-message-row ${message.role}`} key={`${message.role}-${index}`}>
                  {message.role === "assistant" && <span className="assistant-message-avatar" aria-hidden="true">ma</span>}
                  <p className={`chat-message ${message.role}`}>{message.text}</p>
                </div>
              ))}
            </div>
            <div className="assistant-suggestions" aria-label="Quick questions">
              {suggestedQuestions.map(({ label, icon, question }) => (
                <button key={label} type="button" onClick={() => sendAssistantQuestion(question)}>
                  <span aria-hidden="true">{icon}</span>
                  {label}
                </button>
              ))}
            </div>
            <form className="assistant-input" onSubmit={handleAssistantSubmit}>
              <label className="sr-only" htmlFor="guide-question">Ask about Mudabbir</label>
              <input id="guide-question" value={chatInput} onChange={(event) => setChatInput(event.target.value)} placeholder="Ask about skills, projects, background…" maxLength="300" />
              <button type="submit" aria-label="Send question"><ArrowIcon /></button>
            </form>
          </div>
        )}
        <button className="assistant-trigger" type="button" aria-label={chatOpen ? "Close portfolio guide" : "Ask Bot"} aria-expanded={chatOpen} onClick={() => setChatOpen(!chatOpen)}>
          <span className="assistant-bot-art" aria-hidden="true">
            <span className="assistant-bot-spark assistant-bot-spark-one" />
            <span className="assistant-bot-spark assistant-bot-spark-two" />
            <AssistantIcon />
          </span>
          <span className="assistant-trigger-label">{chatOpen ? "Close Bot" : "Ask Bot"}</span>
        </button>
      </aside>
    </>
  );
}
