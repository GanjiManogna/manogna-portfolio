"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
];
const sectionLinks = [...links.map(({ href }) => href), "#contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = sectionLinks.map((href) => document.getElementById(href.slice(1)));
    const nav = header.current;
    if (!nav) return;
    const root = document.documentElement;
    let frame = 0;
    let anchorOffset = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      const ratio = max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${ratio})`;
      let current = "";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= anchorOffset + 2) current = "#" + section.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const measure = () => {
      anchorOffset = Math.ceil(nav.getBoundingClientRect().height + (parseFloat(getComputedStyle(nav).top) || 0)) + 12;
      root.style.setProperty("--anchor-offset", `${anchorOffset}px`);
      schedule();
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(nav);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      root.style.removeProperty("--anchor-offset");
    };
  }, []);

  return (
    <header className="nav-shell" ref={header}>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <nav className="navbar" aria-label="Main navigation" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}>
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">gm</span><span>Ganji Manogna</span>
        </a>
        <div className="nav-actions">
          <ThemeToggle />
          <a href="#contact" className="nav-contact" aria-current={active === "#contact" ? "location" : undefined} onClick={() => setOpen(false)}>
            Contact <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button ref={menuButton} className="icon-button mobile-toggle" type="button"
            aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="nav-links"
            onClick={() => {
              setOpen(!open);
              if (!open) requestAnimationFrame(() => menu.current?.querySelector("a")?.focus());
            }}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <div id="nav-links" className="nav-links" data-open={open} ref={menu}>
          {links.map(({ href, label }) => (
            <a href={href} key={href} aria-current={active === href ? "location" : undefined} onClick={(event) => {
              if (!open) return;
              setOpen(false);
              const section = document.querySelector<HTMLElement>(event.currentTarget.hash);
              section?.setAttribute("tabindex", "-1");
              section?.focus({ preventScroll: true });
            }}>{label}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}
