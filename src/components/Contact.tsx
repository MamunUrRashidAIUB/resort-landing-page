"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-teal-50">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-teal-600">
            Contact Us
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">
            Plan Your Dream Stay
          </h2>

          <p className="mt-4 text-gray-600">
            Tell us about your vacation and our team will prepare the perfect
            experience for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden relative min-h-[600px]"
          >
            <img
              src="/room1.jpg"
              alt="Resort"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

            <div className="relative h-full flex flex-col justify-end p-8 text-white">

              <div className="mb-4">
                <span className="inline-block bg-teal-500/20 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-sm">
                  Luxury Experience
                </span>
              </div>

              <h3 className="text-3xl font-bold mb-4">
                Paradise Resort
              </h3>

              <p className="text-white/80 leading-relaxed">
                Ocean views, luxury rooms, private villas, spa experiences,
                gourmet dining and unforgettable memories await.
              </p>

              <div className="mt-8 space-y-3 text-sm text-white/90">
                <p>Dhaka, Bangladesh</p>
                <p>+880 123 456 789</p>
                <p>reservations@paradiseresort.com</p>
              </div>

            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100"
          >

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="John Smith"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Check-In
                </label>

                <input
                  type="date"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Check-Out
                </label>

                <input
                  type="date"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Guests
                </label>

                <select className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4+ Guests</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Room Type
                </label>

                <select className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500">
                  <option>Deluxe Room</option>
                  <option>Family Suite</option>
                  <option>Ocean Villa</option>
                </select>
              </div>

            </div>

            <div className="mt-5">
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Special Request
              </label>

              <textarea
                rows={5}
                placeholder="Tell us about your preferred stay experience..."
                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none resize-none focus:border-teal-500"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="
                mt-6
                w-full
                rounded-xl
                bg-teal-600
                py-4
                text-white
                font-semibold
                shadow-lg
                hover:bg-teal-700
                transition
              "
            >
              Request Reservation
            </motion.button>

          </motion.form>

        </div>
      </div>
    </section>
  );
}