"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const roomTypeKeys = ["deluxe", "family", "villa"] as const;
const guestOptionKeys = ["one", "two", "three", "fourPlus"] as const;

export default function Contact() {
  const t = useTranslations("contact");
  const tRooms = useTranslations("rooms.items");

  return (
    <section className="py-24 bg-gradient-to-b from-white to-teal-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-teal-600">
            {t("eyebrow")}
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">
            {t("title")}
          </h2>

          <p className="mt-4 text-gray-600">{t("subtitle")}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden relative min-h-[600px]"
          >
            <img
              src="/room1.jpg"
              alt={t("brand")}
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

            <div className="relative h-full flex flex-col justify-end p-8 text-white">
              <div className="mb-4">
                <span className="inline-block bg-teal-500/20 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-sm">
                  {t("badge")}
                </span>
              </div>

              <h3 className="text-3xl font-bold mb-4">{t("brand")}</h3>

              <p className="text-white/80 leading-relaxed">
                {t("description")}
              </p>

              <div className="mt-8 space-y-3 text-sm text-white/90">
                <p>{t("location")}</p>
                <p>{t("phone")}</p>
                <p>{t("email")}</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  {t("form.fullName")}
                </label>

                <input
                  type="text"
                  placeholder={t("form.fullNamePlaceholder")}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  {t("form.email")}
                </label>

                <input
                  type="email"
                  placeholder={t("form.emailPlaceholder")}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  {t("form.checkIn")}
                </label>

                <input
                  type="date"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  {t("form.checkOut")}
                </label>

                <input
                  type="date"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  {t("form.guests")}
                </label>

                <select className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500">
                  {guestOptionKeys.map((key) => (
                    <option key={key}>{t(`form.guestOptions.${key}`)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  {t("form.roomType")}
                </label>

                <select className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500">
                  {roomTypeKeys.map((key) => (
                    <option key={key}>{tRooms(`${key}.title`)}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label className="block mb-2 text-sm font-medium text-gray-700">
                {t("form.specialRequest")}
              </label>

              <textarea
                rows={5}
                placeholder={t("form.specialRequestPlaceholder")}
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
              {t("form.submit")}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
