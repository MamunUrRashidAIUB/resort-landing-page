import Image from "next/image";

export default function Gallery() {
  const images = [
    { src: "/g1.jpg", alt: "Resort pool view" },
    { src: "/g2.jpg", alt: "Oceanfront lounge" },
    { src: "/g3.jpg", alt: "Luxury resort room" },
    { src: "/g4.jpg", alt: "Palm-lined pathway" },
    { src: "/g5.jpg", alt: "Spa area" },
    { src: "/g6.jpg", alt: "Sunset resort" },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Resort Gallery
          </h2>

          <p className="mt-4 text-gray-600 text-base md:text-lg">
            A glimpse of luxury, nature, and comfort.
          </p>
        </div>

        {/* GRID */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {images.map((img, i) => (
            <div
              key={i}
              className="relative aspect-[4/3] overflow-hidden rounded-xl"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover hover:scale-110 transition duration-500"
              />
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}