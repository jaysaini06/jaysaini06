"use client";
import Link from "next/link";
export function Magnetic({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="btn"
      onPointerMove={(e) => {
        if (
          e.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.translate = [
          (e.clientX - box.left - box.width / 2) * 0.09,
          (e.clientY - box.top - box.height / 2) * 0.15,
        ]
          .map((n) => n + "px")
          .join(" ");
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.translate = "";
      }}
    >
      {children}
    </Link>
  );
}
