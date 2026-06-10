"use client";

import { useEffect, useState, useRef } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<NodeJS.Timeout | null>(null);
  const [active, setActive] = useState("home");

  const links = [
    { label: "Home", href: "#home", id: "home" },
    { label: "Features", href: "#features", id: "features" },
    { label: "Rooms", href: "#rooms", id: "rooms" },
    { label: "Gallery", href: "#gallery", id: "gallery" },
    { label: "Contact", href: "#footer", id: "footer" },
  ];

  useEffect(() => {
    const sections = links.map((l) =>
      document.getElementById(l.id)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((sec) => {
      if (sec) observer.observe(sec);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  return (
    <header className="navbar">
      <div className="container h-full flex items-center justify-between">

        <a
          href="#home"
          className="logo"
          onClick={() => {
            setActive("home");
            if (open) {
              setClosing(true);
              if (closeTimer.current) clearTimeout(closeTimer.current);
              closeTimer.current = setTimeout(() => {
                setOpen(false);
                setClosing(false);
              }, 300);
            }
          }}
        >
          Paradise Resort
        </a>

        {/* Desktop */}
        <nav className="hidden md:flex gap-8">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`nav-link ${
                active === link.id ? "text-teal-600 font-bold" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

       <button className="btn-primary hidden md:block">
  Book Now
</button>

        {/* Mobile */}
        <button
          className="md:hidden text-2xl"
            onClick={() => {
              if (open) {
                setClosing(true);
                if (closeTimer.current) clearTimeout(closeTimer.current);
                closeTimer.current = setTimeout(() => {
                  setOpen(false);
                  setClosing(false);
                }, 300);
              } else {
                setOpen(true);
              }
            }}
        >
          {open && !closing ? "✕" : "☰"}
        </button>
      </div>

      {(open || closing) && (
        <div
          className={`md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4 mobile-menu ${
            closing ? "closing" : "open"
          }`}
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => {
                // play closing animation then unmount
                setClosing(true);
                if (closeTimer.current) clearTimeout(closeTimer.current);
                closeTimer.current = setTimeout(() => {
                  setOpen(false);
                  setClosing(false);
                }, 300);
              }}
              className={`nav-link ${
                active === link.id ? "font-bold text-teal-600" : ""
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}