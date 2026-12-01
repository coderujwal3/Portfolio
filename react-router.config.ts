import type { Config } from "@react-router/dev/config";

export default {
  appDirectory: "src",

  // Disable runtime SSR while retaining build-time prerendering.
  ssr: false,

  // Generate these routes during production builds.
  prerender: [
    "/",
    "/about",
    "/skills",
    "/experience",
    "/projects",
    "/blog",
    "/blog/building-image-forensic",
    "/blog/building-phoenix-shell",
    "/blog/designing-scamsentry-ai",
    "/blog/building-dhoomchhalle",
    "/blog/building-samwaad",
    "/blog/building-attendance-face-recognition",
    "/contact",
  ],
} satisfies Config;