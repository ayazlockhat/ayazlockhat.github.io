import React from "react";

export default function BulletList({ items = [], className = "" }) {
  if (!items.length) return null;

  return (
    <ul className={`ui-bullets ${className}`.trim()}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
