"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export default function Navbar() {
  const t = useTranslations("navbar");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const links = [
    { label: t("home"), href: "#home", id: "home" },
    { label: t("features"), href: "#features", id: "features" },
    { label: t("rooms"), href: "#rooms", id: "rooms" },
    { label: t("gallery"), href: "#gallery", id: "gallery" },
    { label: t("contact"), href: "#contact", id: "contact" },
  ];

  useEffect(() => {
    const sectionIds = ["home", "features", "rooms", "gallery", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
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
      <div className="h-[72px] md:h-[80px] max-w-[1200px] mx-auto px-4 flex items-center justify-between">
        <a href="#home" className="text-xl md:text-2xl font-bold text-teal-600">
          {t("brand")}
        </a>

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

        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-1 text-sm font-medium">
            <Link
              href="/"
              locale="en"
              className={`px-2 py-1 rounded transition ${
                locale === "en"
                  ? "text-teal-600 bg-teal-50"
                  : "text-gray-500 hover:text-teal-600"
              }`}
            >
              EN
            </Link>
            <span className="text-gray-300">|</span>
            <Link
              href="/"
              locale="bn"
              className={`px-2 py-1 rounded transition ${
                locale === "bn"
                  ? "text-teal-600 bg-teal-50"
                  : "text-gray-500 hover:text-teal-600"
              }`}
            >
              বাং
            </Link>
          </div>

          <button className="bg-teal-600 text-white px-10 py-3 rounded-xl font-semibold hover:bg-teal-700 transition shadow-md">
            {t("book")}
          </button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-gray-800"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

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

          <div className="flex items-center gap-2 py-2">
            <Link
              href="/"
              locale="en"
              onClick={() => setOpen(false)}
              className={`px-3 py-1.5 rounded text-sm font-medium ${
                locale === "en"
                  ? "text-teal-600 bg-teal-50"
                  : "text-gray-600"
              }`}
            >
              English
            </Link>
            <Link
              href="/"
              locale="bn"
              onClick={() => setOpen(false)}
              className={`px-3 py-1.5 rounded text-sm font-medium ${
                locale === "bn"
                  ? "text-teal-600 bg-teal-50"
                  : "text-gray-600"
              }`}
            >
              বাংলা
            </Link>
          </div>

          <button className="mt-2 w-full bg-teal-600 text-white py-3 rounded-xl font-semibold text-base">
            {t("book")}
          </button>
        </div>
      </div>
    </header>
  );
}
