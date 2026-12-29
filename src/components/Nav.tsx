"use client";
import { useState, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

export default function Nav() {
  const path = usePathname();
  const [open, set] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Link
          className="logo"
          href="/"
          aria-label="JS. Jay Saini home"
          onClick={() => set(false)}
        >
          JS<span>.</span>
        </Link>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="links"
          ref={toggle}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="links" className={open ? "open" : ""}>
          {[
            "Home",
            "Projects",
            "Experience",
            "Education",
            "Writing & Research",
            "Beyond",
            "About",
            "Contact",
          ].map((label) => {
            const href =
              label === "Home"
                ? "/"
                : label === "Writing & Research"
                  ? "/writing"
                  : "/" + label.toLowerCase();
            return (
              <Link
                key={label}
                href={href}
                aria-current={
                  path === href || path.startsWith(href + "/")
                    ? "page"
                    : undefined
                }
                onClick={() => set(false)}
              >
                {label}
                {label === "Contact" && <ArrowUpRight size={17} />}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
