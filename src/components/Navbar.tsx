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
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-[100] bg-white/80 backdrop-blur border-b border-gray-200">

      {/* NAV BAR */}
      <div className="h-[72px] md:h-[80px] max-w-[1200px] mx-auto px-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="text-xl md:text-2xl font-bold text-teal-600">
          Paradise Resort
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`text-base font-medium transition ${
                active === link.id
                  ? "text-teal-600"
                  : "text-gray-600 hover:text-teal-600"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Button */}
        <button className="hidden md:block bg-teal-600 text-white px-10 py-3 rounded-xl font-semibold hover:bg-teal-700 transition shadow-md">
          Book Now
        </button>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-gray-800"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden border-t border-gray-200 bg-white overflow-hidden transition-all duration-300 ${
          open ? "max-h-[60vh] py-3" : "max-h-0 py-0"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col gap-2">

          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`text-base font-medium py-2 px-3 rounded-md transition ${
                active === link.id
                  ? "text-teal-600 bg-teal-50"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {link.label}
            </a>
          ))}

          <button className="mt-2 w-full bg-teal-600 text-white py-3 rounded-xl font-semibold text-base">
            Book Now
          </button>

        </div>
      </div>

    </header>
  );
}