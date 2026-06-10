"use client";

import { motion } from "framer-motion";

export default function Rooms() {
  const rooms = [
    {
      title: "Deluxe Room",
      price: "$120",
      desc: "Comfortable room with modern amenities and garden view.",
      image: "/room1.jpg",
    },
    {
      title: "Family Suite",
      price: "$220",
      desc: "Spacious suite perfect for families with ocean view.",
      image: "/room2.jpg",
    },
    {
      title: "Ocean Villa",
      price: "$350",
      desc: "Private villa with direct access to beach and pool.",
      image: "/room3.jpg",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs tracking-[0.2em] uppercase font-semibold text-teal-600">
            Luxury stays
          </p>

          <h2 className="mt-3 text-4xl font-bold text-gray-900">
            Our Rooms
          </h2>

          <p className="mt-4 text-gray-600">
            Premium comfort with ocean-inspired design and world-class hospitality.
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {rooms.map((room, i) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.03 }}
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-lg cursor-pointer"
            >

              {/* IMAGE */}
              <motion.img
                src={room.image}
                alt={room.title}
                className="absolute inset-0 h-full w-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.6 }}
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* CONTENT */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">

                {/* TOP ROW */}
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">
                    {room.title}
                  </h3>

                  <span className="text-teal-300 font-semibold text-sm">
                    {room.price}/night
                  </span>
                </div>

                {/* DESC */}
                <p className="mt-2 text-sm text-white/80 leading-relaxed">
                  {room.desc}
                </p>

                {/* BUTTON */}
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                  className="
                    mt-5 w-full
                    bg-white/10 backdrop-blur-md
                    border border-white/20
                    text-white
                    py-3 rounded-xl
                    font-semibold text-sm
                    tracking-wide
                    hover:bg-teal-500/20 hover:border-teal-400/40
                    transition
                  "
                >
                  Book Now →
                </motion.button>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}