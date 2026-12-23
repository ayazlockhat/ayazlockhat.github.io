import React from "react";

export default function Button({ href, external = false, className = "", children, ...rest }) {
  if (href) {
    return (
      <a
        href={href}
        className={`ui-button ${className}`.trim()}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={`ui-button ${className}`.trim()} {...rest}>
      {children}
    </button>
  );
}
