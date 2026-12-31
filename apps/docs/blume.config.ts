import * as NodeFS from "node:fs";
import * as NodePath from "node:path";

import { defineConfig } from "blume";

const DOCS_ROOT = NodePath.resolve(import.meta.dirname, "../../docs/user");

// The sidebar follows the "Documentation index" section of README.md.
function sidebarFromReadme() {
  const readme = NodeFS.readFileSync(NodePath.join(DOCS_ROOT, "README.md"), "utf8");
  const groups: { label: string; items: string[] }[] = [];
  let inIndex = false;
  for (const rawLine of readme.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (/^##\s+Documentation index$/i.test(line)) {
      inIndex = true;
      continue;
    }
    if (!inIndex) continue;
    if (/^##\s/.test(line)) break;
    const heading = /^###\s+(.+)$/.exec(line);
    if (heading?.[1]) {
      groups.push({ label: heading[1], items: [] });
      continue;
    }
    const slug = /^-\s+\[[^\]]+\]\(\.\/([^)#]+)\.md/.exec(line)?.[1];
    if (slug) groups.at(-1)?.items.push(`/${slug}`);
  }
  return ["/", ...groups];
}

export default defineConfig({
  title: "T3 Code Docs",
  description:
    "How to install, use, and run T3 Code, the open-source control plane for coding agents.",
  logo: { image: "/logo.svg", text: "Code", href: "https://bharinosha.github.io/t3code" },
  github: { owner: "bharinosha", repo: "t3code", dir: "apps/docs" },
  theme: { mode: "dark", toggle: false },
  content: { root: DOCS_ROOT },
  navigation: {
    sidebar: sidebarFromReadme(),
    actions: [{ href: "https://bharinosha.github.io/t3code/download", label: "Download" }],
    // The footer lists GitHub as a text link, like bharinosha.github.io/t3code.
    repo: false,
  },
  // Mirrors the bharinosha.github.io/t3code footer in apps/marketing/src/layouts/Layout.astro.
  footer: {
    copyright: `© ${new Date().getFullYear()} T3 Tools Inc · MIT licensed`,
    links: [
      { label: "GitHub", href: "https://github.com/bharinosha/t3code" },
      { label: "Discord", href: "https://bharinosha.github.io/t3code/" },
      { label: "Download", href: "https://bharinosha.github.io/t3code/download" },
      {
        label: "iOS app",
        href: "https://apps.apple.com/us/app/t3-code-remote-claude-more/id6787819824",
      },
      {
        label: "Android app",
        href: "https://play.google.com/store/apps/details?id=com.t3tools.t3code",
      },
      { label: "Terms", href: "https://bharinosha.github.io/t3code/terms-of-service" },
      { label: "Privacy", href: "https://bharinosha.github.io/t3code/privacy-policy" },
      { label: "Security", href: "https://bharinosha.github.io/t3code/security-policy" },
    ],
  },
  ai: { openInChat: false },
  feedback: false,
  // apps/marketing serves the site-wide robots.txt.
  seo: { robots: false },
  // Served from apps/marketing's output at bharinosha.github.io/t3code/docs.
  deployment: { site: "https://bharinosha.github.io/t3code", base: "/docs" },
});
