"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const images = ["/Hero.jpg", "/hero2.jpg", "/hero3.jpg"];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative isolate z-0 h-screen w-full overflow-hidden flex items-center justify-center">

      {/* Background Images */}
      {images.map((img, i) => (
        <Image
          key={i}
          src={img}
          alt="Hero image"
          fill
          priority={i === 0}
          className={`object-cover absolute inset-0 z-0 transition-opacity duration-1000 ${
            i === index ? "opacity-100 scale-105" : "opacity-0"
          }`}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 md:bg-black/50 z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 max-w-3xl px-6 text-center md:text-left">

        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
          Escape To Paradise
        </h1>

        <p className="mt-4 text-base md:text-lg text-gray-200">
          Luxury resort experience with ocean views, spa, and world-class hospitality.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

          <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-xl font-semibold transition shadow-md">
            Book Now
          </button>

          <button className="border border-white/70 text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-black transition">
            Explore Rooms
          </button>

        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition ${
              i === index ? "bg-white scale-125" : "bg-white/40"
            }`}
          />
        ))}
      </div>

    </section>
  );
}