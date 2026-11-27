import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: ["**/public/Mudabbir_Ali_CV.pdf"],
    },
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
