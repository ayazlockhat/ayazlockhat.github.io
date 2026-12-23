import React from "react";

export default function Card({
  as: Tag = "div",
  interactive = false,
  className = "",
  children,
  ...rest
}) {
  return (
    <Tag
      className={`ui-card ${interactive ? "ui-card--interactive" : ""} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
