export default function sitemap() {
  return ["", "/projects", "/audiovisual"].map((path) => ({
    url: `https://iairkaplun.com.ar${path}`,
  }));
}
