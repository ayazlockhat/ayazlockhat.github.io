import React from "react";
import { Briefcase, GraduationCap, MapPin, Mail, FileText } from "lucide-react";
import Section from "./ui/Section";
import Card from "./ui/Card";
import Reveal from "./ui/Reveal";
import RichText from "./ui/RichText";
import { BadgeList } from "./ui/Badge";
import { profile, bio, coreSkills } from "../data/profile";

const infoRows = [
  { Icon: Briefcase, label: profile.role },
  { Icon: GraduationCap, label: profile.education.school, href: profile.education.url, external: true },
  { Icon: MapPin, label: profile.location },
  { Icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { Icon: FileText, label: "Resume", href: profile.resume, external: true },
];

export default function About() {
  return (
    <Section id="about" title="about me" compactTop>
      <div className="about-grid">
        <Reveal style={{ height: "100%" }}>
          <Card as="article" className="profile-card">
            <img
              className="profile-photo"
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
            />
            <div className="profile-body">
              <h3 className="card-heading">{profile.name}</h3>
              <p className="profile-summary">{profile.shortBio}</p>
              <ul className="profile-info-list">
                {infoRows.map(({ Icon, label, href, external }) => (
                  <li key={label} className="profile-info-item">
                    <Icon size={20} className="profile-info-icon" aria-hidden="true" />
                    {href ? (
                      <a
                        href={href}
                        className="profile-info-link"
                        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                      >
                        {label}
                      </a>
                    ) : (
                      <span>{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={90} style={{ height: "100%" }}>
          <Card as="article" className="bio-card">
            <h3 className="card-heading">Who I am</h3>
            {bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="bio-paragraph">
                <RichText text={paragraph} />
              </p>
            ))}

            <div className="bio-skills">
              <h4 className="bio-skills-label">Skills</h4>
              <BadgeList items={coreSkills} variant="outline" label="Core skills" />
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
