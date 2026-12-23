import React from "react";
import Reveal from "./Reveal";

export default function Section({ id, title, compactTop = false, children }) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`ui-section ${compactTop ? "ui-section--compact-top" : ""}`.trim()}
    >
      <Reveal>
        <h2 id={headingId} className="ui-section-title">
          / {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}
