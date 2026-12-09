import { projects } from "./data/projects";

const site = "https://iairkaplun.com.ar";

export default function sitemap() {
  const lastModified = new Date();
  return [
    "",
    "/projects",
    "/audiovisual",
    ...projects.map(({ slug }) => `/projects/${slug}`),
  ].map((path) => ({ url: `${site}${path}`, lastModified }));
}
