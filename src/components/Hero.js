import React from "react";
import { Mail, FileText } from "lucide-react";
import useTypewriter from "../hooks/useTypewriter";
import Reveal from "./ui/Reveal";
import Button from "./ui/Button";
import { profile } from "../data/profile";

const segments = [
  { text: "Hi, I'm ", className: "" },
  { text: profile.firstName, className: "gradient-text hero-name" },
  { text: "!", className: "" },
];

const fullGreeting = segments.map((s) => s.text).join("");

export default function Hero() {
  const visibleCount = useTypewriter(fullGreeting.length);

  let remaining = visibleCount;
  const typedSegments = segments.map((segment, index) => {
    const shown = segment.text.slice(0, Math.max(0, remaining));
    remaining -= segment.text.length;
    if (!shown) return null;
    return (
      <span key={index} className={segment.className || undefined}>
        {shown}
      </span>
    );
  });

  return (
    <section id="intro" className="hero" aria-label="Introduction">
      <h1 className="hero-title" aria-label={fullGreeting}>
        <span aria-hidden="true">
          {typedSegments}
          <span className="typewriter-caret">|</span>
        </span>
      </h1>

      <Reveal>
        <p className="hero-subtitle">{profile.subtitle}</p>
        <p className="hero-desc">{profile.tagline}</p>

        <div className="hero-actions">
          <Button href={`mailto:${profile.email}`}>
            <Mail size={16} aria-hidden="true" />
            Get in touch
          </Button>
          <Button href={profile.resume} external>
            <FileText size={16} aria-hidden="true" />
            Resume
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
