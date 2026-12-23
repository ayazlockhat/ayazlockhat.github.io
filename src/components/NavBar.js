import React from "react";
import { Mail, FileText } from "lucide-react";
import { Tooltip } from "./ui/Tooltip";
import { GitHubIcon, LinkedInIcon } from "./ui/BrandIcons";
import { profile } from "../data/profile";

const navItems = [
  { href: "#intro", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
];

const socialItems = [
  { href: `mailto:${profile.email}`, label: "Email", icon: <Mail size={19} />, external: false },
  { href: profile.socials.github, label: "GitHub", icon: <GitHubIcon size={19} />, external: true },
  {
    href: profile.socials.linkedin,
    label: "LinkedIn",
    icon: <LinkedInIcon size={19} />,
    external: true,
  },
  { href: profile.resume, label: "Resume", icon: <FileText size={19} />, external: true },
];

export default function NavBar() {
  return (
    <header className="nav-header">
      <nav className="nav-inner" aria-label="Primary">
        <a href="#intro" className="nav-brand">
          | {profile.handle} |
        </a>

        <ul className="nav-links">
          {navItems.map(({ href, label }) => (
            <li key={href}>
              <a href={href} className="nav-link">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-socials">
          {socialItems.map(({ href, label, icon, external }) => (
            <Tooltip key={label} content={label}>
              <a
                href={href}
                aria-label={label}
                className="ui-icon-btn"
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {icon}
              </a>
            </Tooltip>
          ))}
        </div>
      </nav>
    </header>
  );
}
