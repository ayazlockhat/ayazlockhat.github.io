import React from "react";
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
  return (
    <RadixTabs.List aria-label={label} className={`ui-tabs-list ${className}`.trim()}>
      {children}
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

export function TabsContent({ value, className = "", children }) {
  return (
    <RadixTabs.Content value={value} className={`ui-tabs-panel ${className}`.trim()}>
      {children}
    </RadixTabs.Content>
  );
}
