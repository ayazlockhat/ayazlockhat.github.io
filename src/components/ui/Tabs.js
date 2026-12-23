import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import * as RadixTabs from "@radix-ui/react-tabs";

export function Tabs({ defaultValue, orientation = "vertical", className = "", children }) {
  return (
    <RadixTabs.Root
      defaultValue={defaultValue}
      orientation={orientation}
      className={`ui-tabs ${className}`.trim()}
    >
      {children}
    </RadixTabs.Root>
  );
}

export function TabsList({ label, className = "", children }) {
  const listRef = useRef(null);
  const hasMeasuredRef = useRef(false);
  const [indicator, setIndicator] = useState({ style: { opacity: 0 }, animated: false });

  const updateIndicator = useCallback(() => {
    const listEl = listRef.current;
    if (!listEl) return;

    const activeEl = listEl.querySelector('[role="tab"][data-state="active"]');
    if (!activeEl) return;

    const isHorizontal = window.getComputedStyle(listEl).flexDirection === "row";
    const style = isHorizontal
      ? {
          transform: `translateX(${activeEl.offsetLeft}px)`,
          width: `${activeEl.offsetWidth}px`,
          opacity: 1,
        }
      : {
          transform: `translateY(${activeEl.offsetTop}px)`,
          height: `${activeEl.offsetHeight}px`,
          opacity: 1,
        };

    const animated = hasMeasuredRef.current;
    hasMeasuredRef.current = true;
    setIndicator({ style, animated });
  }, []);

  useLayoutEffect(() => {
    const listEl = listRef.current;
    if (!listEl) return undefined;

    updateIndicator();

    const mutationObserver = new MutationObserver(updateIndicator);
    mutationObserver.observe(listEl, {
      attributes: true,
      attributeFilter: ["data-state"],
      subtree: true,
    });

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateIndicator) : null;
    if (resizeObserver) resizeObserver.observe(listEl);

    window.addEventListener("resize", updateIndicator);
    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) updateIndicator();
    });

    return () => {
      cancelled = true;
      mutationObserver.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateIndicator);
    };
  }, [updateIndicator]);

  return (
    <RadixTabs.List
      ref={listRef}
      aria-label={label}
      className={`ui-tabs-list ${className}`.trim()}
    >
      {children}
      <span
        aria-hidden="true"
        className={`ui-tabs-indicator ${indicator.animated ? "ui-tabs-indicator--animated" : ""}`.trim()}
        style={indicator.style}
      />
    </RadixTabs.List>
  );
}

export function TabsTrigger({ value, className = "", children }) {
  return (
    <RadixTabs.Trigger value={value} className={`ui-tabs-trigger ${className}`.trim()}>
      {children}
    </RadixTabs.Trigger>
  );
}

export function TabsPanels({ className = "", children }) {
  return <div className={`ui-tabs-panels ${className}`.trim()}>{children}</div>;
}

export function TabsContent({ value, className = "", children }) {
  return (
    <RadixTabs.Content
      value={value}
      forceMount
      className={`ui-tabs-panel ${className}`.trim()}
    >
      {children}
    </RadixTabs.Content>
  );
}
