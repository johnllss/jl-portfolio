import { useEffect, useState } from "react";
import { NavLink, Outlet, ScrollRestoration, useNavigate } from "react-router-dom";
import { Icon } from "./icons";
import { MorphMenu } from "./MorphMenu";
import type { MorphMenuItem } from "./MorphMenu";

type Theme = "dark" | "light";

const GITHUB = "https://github.com/johnllss";
const LINKEDIN = "https://www.linkedin.com/in/john-lloyd-suñga";

function readTheme(): Theme {
  try {
    return localStorage.getItem("theme") === "light" ? "light" : "dark";
  } catch {
    return "dark"; // storage can be blocked; dark is the design system default
  }
}

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/resume", label: "Resume" },
  { to: "/references", label: "References" },
  { to: "/contact", label: "Contact" },
];

export function Layout() {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const navigate = useNavigate();

  const quickActions: MorphMenuItem[] = [
    {
      id: "copy-link",
      label: "Copy page link",
      icon: "copy",
      shortcut: "c",
      onSelect: async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          return "Link copied";
        } catch {
          return "Copy failed";
        }
      },
    },
    { id: "message", label: "Send a message", icon: "send", shortcut: "m", onSelect: () => navigate("/contact") },
    { id: "resume", label: "Download resume", icon: "download", shortcut: "d", href: "/resume.pdf", download: true },
    { id: "github", label: "GitHub", icon: "git-branch", shortcut: "g", href: GITHUB, external: true, separatorBefore: true },
    { id: "linkedin", label: "LinkedIn", icon: "user", shortcut: "l", href: LINKEDIN, external: true },
  ];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage blocked: theme just won't persist */
    }
  }, [theme]);

  return (
    <>
      <nav className="nav" aria-label="Main">
        <div className="container nav-inner">
          <NavLink to="/" className="brand">
            <span className="brand-mark">JL</span> John Lloyd Suñga
          </NavLink>
          <div className="nav-links">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end}>
                {l.label}
              </NavLink>
            ))}
          </div>
          <div className="nav-tools">
            <MorphMenu label="Actions" icon="bolt" items={quickActions} />
            <button
              className="icon-btn"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} John Lloyd Suñga. Career e-Portfolio.</span>
          <div className="footer-links">
            <a href={GITHUB} target="_blank" rel="noreferrer">
              <Icon name="git-branch" size={18} /> GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              <Icon name="user" size={18} /> LinkedIn
            </a>
          </div>
        </div>
      </footer>
      <ScrollRestoration />
    </>
  );
}
