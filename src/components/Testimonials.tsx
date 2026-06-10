"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {
  const reviews = [
    {
      name: "John Smith",
      role: "Traveler",
      text: "Amazing experience! The service and view were beyond expectations.",
      rating: 5,
    },
    {
      name: "Emily Johnson",
      role: "Family Guest",
      text: "Perfect place for family vacation. Kids loved the pool and beach.",
      rating: 5,
    },
    {
      name: "Michael Brown",
      role: "Couple Stay",
      text: "Very peaceful and romantic environment. Highly recommended.",
      rating: 4,
    },
  ];

  const [index, setIndex] = useState(0);

  const getCard = (i: number) => {
    const position = (i - index + reviews.length) % reviews.length;

    // 0 = active, 1 = behind, 2 = back
    if (position > 2) return null;

    const styles = {
      0: {
        scale: 1,
        y: 0,
        zIndex: 30,
        opacity: 1,
      },
      1: {
        scale: 0.92,
        y: 20,
        zIndex: 20,
        opacity: 0.6,
      },
      2: {
        scale: 0.88,
        y: 40,
        zIndex: 10,
        opacity: 0.3,
      },
    };

    return styles[position as 0 | 1 | 2];
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[900px] mx-auto px-6 text-center">

        {/* Header */}
        <div className="mb-14">
          <p className="text-xs tracking-[0.2em] uppercase font-semibold text-teal-600">
            Testimonials
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Voices of Experience
          </h2>
        </div>

        {/* STACK */}
        <div className="relative h-[320px] flex items-center justify-center">

          <AnimatePresence mode="popLayout">
            {reviews.map((review, i) => {
              const style = getCard(i);
              if (!style) return null;

              return (
                <motion.div
                  key={i}
                  onClick={() => setIndex(i)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={style}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  className="absolute w-full max-w-xl cursor-pointer"
                >
                  <div className="bg-white border border-gray-100 shadow-xl rounded-2xl p-8 text-center">

                    {/* Stars */}
                    <div className="text-yellow-400 mb-3">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </div>

                    {/* Text */}
                    <p className="text-gray-600 text-lg leading-relaxed">
                      “{review.text}”
                    </p>

                    {/* Name */}
                    <div className="mt-6">
                      <div className="font-semibold text-gray-900">
                        {review.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {review.role}
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

        </div>

        {/* CONTROLS */}
        <div className="flex justify-center gap-3 mt-10">
          <button
            onClick={() =>
              setIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
            }
            className="px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50"
          >
            Prev
          </button>

          <button
            onClick={() => setIndex((prev) => (prev + 1) % reviews.length)}
            className="px-4 py-2 rounded-lg bg-teal-600 text-white hover:bg-teal-700"
          >
            Next
          </button>
        </div>

      </div>
    </section>
  );
}