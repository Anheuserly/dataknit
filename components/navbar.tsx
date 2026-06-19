"use client";

import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <a href="#" className="nav-logo"><Logo /></a>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
        <div className={`nav-links ${open ? "is-open" : ""}`}>
          <a href="#platform">Product <ChevronDown size={13} /></a>
          <a href="#developers">Developers <ChevronDown size={13} /></a>
          <a href="#pricing">Pricing</a>
          <a href="#company">Company</a>
        </div>
        <div className="nav-actions">
          <a href="/docs">Docs</a>
          <a href="/login">Sign in</a>
          <a className="button button-sm" href="/signup">Start building <span>↗</span></a>
        </div>
      </nav>
    </header>
  );
}
