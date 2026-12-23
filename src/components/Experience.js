import React from "react";
import Section from "./ui/Section";
import Card from "./ui/Card";
import BulletList from "./ui/BulletList";
import { BadgeList } from "./ui/Badge";
import { Tabs, TabsList, TabsTrigger, TabsPanels, TabsContent } from "./ui/Tabs";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <Section id="experience" title="experience">
      <Card className="experience-card">
        <Tabs defaultValue={experience[0].id}>
          <TabsList label="Work experience">
            {experience.map((role) => (
              <TabsTrigger key={role.id} value={role.id}>
                {role.company}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsPanels>
            {experience.map((role) => (
              <TabsContent key={role.id} value={role.id}>
                <h3 className="job-title">
                  {role.jobTitle} @{" "}
                  <span className="gradient-text job-company">{role.company}</span>
                </h3>
                <div className="job-duration">{role.duration}</div>
                <BulletList items={role.description} className="job-bullets" />
                <BadgeList
                  items={role.skills}
                  variant="outline"
                  label={`${role.company} technologies`}
                  className="job-skills"
                />
              </TabsContent>
            ))}
          </TabsPanels>
        </Tabs>
      </Card>
    </Section>
  );
}
