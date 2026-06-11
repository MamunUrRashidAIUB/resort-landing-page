"use client";

import { useTranslations } from "next-intl";

const featureKeys = [
  { key: "spa", image: "/spa.jpg" },
  { key: "oceanView", image: "/room.jpg", tag: true },
  { key: "dining", image: "/dining.jpg" },
  { key: "wifi", image: "/wifi.jpg" },
  { key: "pickup", image: "/pickup.jpg" },
] as const;

export default function Features() {
  const t = useTranslations("features");

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase font-semibold text-teal-600">
              {t("eyebrow")}
            </p>

            <h2 className="mt-3 text-4xl font-bold text-gray-900">
              {t("title")}
            </h2>

            <p className="mt-4 text-base text-gray-600 leading-relaxed max-w-[520px]">
              {t("subtitle")}
            </p>
          </div>

          <a
            href="#"
            className="flex items-center gap-2 text-sm font-medium text-teal-600 border-b border-teal-600/30 hover:border-teal-600 transition"
          >
            {t("viewAll")}

            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>

        <div className="group relative mt-14 mb-8 h-[420px] overflow-hidden rounded-2xl cursor-pointer">
          <img
            src="/pool.jpg"
            alt={t("heroAlt")}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

          <div className="absolute bottom-10 left-10 right-[35%]">
            <span className="inline-block bg-teal-600 text-white text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full mb-3">
              {t("mostPopular")}
            </span>

            <h3 className="text-3xl font-bold text-white mb-2">
              {t("infinityPool")}
            </h3>

            <p className="text-sm text-gray-200 leading-relaxed mb-5">
              {t("infinityPoolDesc")}
            </p>

            <span className="inline-flex items-center gap-2 text-sm font-medium text-teal-400 hover:gap-3 transition-all">
              {t("exploreExperience")}

              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {featureKeys.map((item) => (
            <div
              key={item.key}
              className="group relative h-[280px] overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={item.image}
                alt={t(`items.${item.key}.title`)}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-4">
                {"tag" in item && item.tag && (
                  <span className="inline-block mb-2 bg-teal-600 text-white text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-full">
                    {t("exclusive")}
                  </span>
                )}

                <div className="h-px w-10 bg-teal-400/50 mb-2" />

                <h3 className="text-lg font-semibold text-white">
                  {t(`items.${item.key}.title`)}
                </h3>

                <p className="text-xs text-gray-300 mt-1 opacity-0 group-hover:opacity-100 transition">
                  {t(`items.${item.key}.desc`)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
