export default function Features() {
  const features = [
    {
      title: "Luxury Spa",
      desc: "Full-body wellness and restoration treatments.",
      image: "/spa.jpg",
    },
    {
      title: "Ocean View Rooms",
      desc: "Wake to breathtaking sea views every morning.",
      image: "/room.jpg",
      tag: "Exclusive",
    },
    {
      title: "Fine Dining",
      desc: "World-class chefs crafting gourmet experiences.",
      image: "/dining.jpg",
    },
    {
      title: "High-Speed WiFi",
      desc: "Seamless connectivity across the entire resort.",
      image: "/wifi.jpg",
    },
    {
      title: "Airport Pickup",
      desc: "Smooth, curated arrival from the first moment.",
      image: "/pickup.jpg",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">

          <div>
            <p className="text-xs tracking-[0.2em] uppercase font-semibold text-teal-600">
              World-class amenities
            </p>

            <h2 className="mt-3 text-4xl font-bold text-gray-900">
              Resort Experiences
            </h2>

            <p className="mt-4 text-base text-gray-600 leading-relaxed max-w-[520px]">
              Everything you need for a perfect luxury stay, carefully curated for your comfort.
            </p>
          </div>

          <a
            href="#"
            className="flex items-center gap-2 text-sm font-medium text-teal-600 border-b border-teal-600/30 hover:border-teal-600 transition"
          >
            View all amenities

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

        {/* Hero Card */}
        <div className="group relative mt-14 mb-8 h-[420px] overflow-hidden rounded-2xl cursor-pointer">

          <img
            src="/pool.jpg"
            alt="Infinity Pool"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />

          {/* Overlay (consistent with hero style) */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

          {/* Content */}
          <div className="absolute bottom-10 left-10 right-[35%]">

            <span className="inline-block bg-teal-600 text-white text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full mb-3">
              Most popular
            </span>

            <h3 className="text-3xl font-bold text-white mb-2">
              Infinity Pool
            </h3>

            <p className="text-sm text-gray-200 leading-relaxed mb-5">
              Where the water meets the horizon — an ocean-facing experience that redefines stillness.
            </p>

            <span className="inline-flex items-center gap-2 text-sm font-medium text-teal-400 hover:gap-3 transition-all">
              Explore experience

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

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">

          {features.map((item) => (
            <div
              key={item.title}
              className="group relative h-[280px] overflow-hidden rounded-xl cursor-pointer"
            >

              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4">

                {item.tag && (
                  <span className="inline-block mb-2 bg-teal-600 text-white text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-full">
                    {item.tag}
                  </span>
                )}

                <div className="h-px w-10 bg-teal-400/50 mb-2" />

                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-300 mt-1 opacity-0 group-hover:opacity-100 transition">
                  {item.desc}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}