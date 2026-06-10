import Image from "next/image";

export default function Gallery() {
  const images = [
    { src: "/g1.jpg", alt: "Resort pool view" },
    { src: "/g2.jpg", alt: "Oceanfront lounge" },
    { src: "/g3.jpg", alt: "Luxury resort room" },
    { src: "/g4.jpg", alt: "Palm-lined pathway" },
    { src: "/g5.jpg", alt: "Spa and relaxation area" },
    { src: "/g6.jpg", alt: "Sunset resort scene" },
  ];

  return (
    <section className="section">
      <div className="container">

        <h2 className="section-title">
          Resort Gallery
        </h2>

        <p className="section-subtitle">
          A glimpse of luxury, nature, and comfort.
        </p>

        <div className="gallery-grid">
          {images.map((img, index) => (
            <article
              key={index}
              className="gallery-item"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="gallery-image"
              />
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}