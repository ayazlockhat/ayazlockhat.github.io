import React from "react";
import { ExternalLink } from "lucide-react";
import Section from "./ui/Section";
import Card from "./ui/Card";
import Reveal from "./ui/Reveal";
import { Badge, BadgeList } from "./ui/Badge";
import { Tooltip } from "./ui/Tooltip";
import { GitHubIcon } from "./ui/BrandIcons";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <Section id="projects" title="projects">
      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 50} style={{ height: "100%" }}>
            <Card as="article" interactive className="project-card">
              <div className="project-media">
                <img src={project.image} alt={`${project.title} preview`} decoding="async" />
              </div>

              <div className="project-body">
                <div className="project-header">
                  <div className="project-title-group">
                    <h3 className="project-title">{project.title}</h3>
                    {project.featured && <Badge variant="subtle">Featured</Badge>}
                  </div>

                  <div className="project-links">
                    {project.githubLink && (
                      <Tooltip content="Source code">
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} — Source code`}
                          className="ui-icon-btn"
                        >
                          <GitHubIcon size={18} />
                        </a>
                      </Tooltip>
                    )}
                    {project.demoLink && (
                      <Tooltip content="Live demo">
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} — Live demo`}
                          className="ui-icon-btn"
                        >
                          <ExternalLink size={18} aria-hidden="true" />
                        </a>
                      </Tooltip>
                    )}
                  </div>
                </div>

                <p className="project-desc">{project.description}</p>

                <BadgeList
                  items={project.technologies}
                  variant="solid"
                  label={`${project.title} technologies`}
                  className="project-tags"
                />
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
