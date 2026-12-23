import React from "react";

export function Badge({ children, variant = "solid", className = "" }) {
  return <span className={`ui-badge ui-badge--${variant} ${className}`.trim()}>{children}</span>;
}

export function BadgeList({ items = [], variant = "solid", label, className = "" }) {
  if (!items.length) return null;

  return (
    <ul className={`ui-badge-list ${className}`.trim()} aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <Badge variant={variant}>{item}</Badge>
        </li>
      ))}
    </ul>
  );
}
