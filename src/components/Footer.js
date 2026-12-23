import React from "react";
import Reveal from "./ui/Reveal";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Reveal>
        <div>Built and designed by {profile.name}.</div>
        <div>All rights reserved. © {new Date().getFullYear()}</div>
      </Reveal>
    </footer>
  );
}
