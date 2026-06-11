"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  { src: "/g1.jpg", alt: "Resort pool view" },
  { src: "/g2.jpg", alt: "Ocean lounge" },
  { src: "/g3.jpg", alt: "Luxury room" },
  { src: "/g4.jpg", alt: "Palm walkway" },
  { src: "/g5.jpg", alt: "Spa experience" },
];

export default function Gallery() {
  const [index, setIndex] = useState(0);

  const dragEnd = (_: any, info: any) => {
    if (info.offset.x < -80) {
      setIndex((prev) => (prev + 1) % images.length);
    } else if (info.offset.x > 80) {
      setIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  return (
    <section className="py-24 bg-white text-black overflow-hidden">
      
      {/* HEADER */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          Resort Gallery
        </h2>
        <p className="text-gray-600 mt-3">
          Drag to explore luxury moments
        </p>
      </div>

      {/* CAROUSEL AREA */}
      <div className="relative h-[520px] flex items-center justify-center">

        <AnimatePresence mode="popLayout">
          {images.map((img, i) => {
            const offset = i - index;

            if (Math.abs(offset) > 2) return null;

            return (
              <motion.div
                key={img.src}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={dragEnd}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  x: offset * 260,
                  rotateY: offset * -25,
                  scale: offset === 0 ? 1 : 0.85,
                  opacity: offset === 0 ? 1 : 0.5,
                  zIndex: offset === 0 ? 10 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 20,
                }}
                className="absolute w-[340px] h-[440px] rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing shadow-xl"
              >
                
                {/* IMAGE */}
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />

                {/* LIGHT OVERLAY (subtle premium feel) */}
                <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-white/5" />

                {/* CAPTION */}
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-sm font-medium text-black/80 backdrop-blur-sm bg-white/60 px-3 py-1 rounded-lg inline-block">
                    {img.alt}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>

      </div>
    </section>
  );
}