import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      <Image
        src="/Hero.jpg"
        alt="Luxury resort hero background"
        fill
        priority
        sizes="100vw"
        className="hero-image"
      />

      <div className="hero-overlay" />

      <div className="hero-container">
        <div className="hero-content">
        <h1 className="hero-title">
          Escape To Paradise
        </h1>

        <p className="hero-subtitle">
          Luxury resort experience with ocean views, spa, and world-class hospitality.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">
            Book Now
          </button>

          <button className="btn-outline">
            Explore Rooms
          </button>
        </div>

        </div>

      </div>
    </section>
  );
}