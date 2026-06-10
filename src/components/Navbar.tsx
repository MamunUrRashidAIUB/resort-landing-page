"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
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

  return (
    <header className="navbar">
      <div className="container h-full flex items-center justify-between">

        <div className="logo">Paradise Resort</div>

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
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setOpen(false)}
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