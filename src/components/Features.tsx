export default function Features() {
  const features = [
    {
      title: "Infinity Pool",
      desc: "Relax with ocean-facing infinity pool experience.",
      icon: "🏊‍♂️",
    },
    {
      title: "Luxury Spa",
      desc: "Full body relaxation and wellness treatments.",
      icon: "💆‍♀️",
    },
    {
      title: "Ocean View Rooms",
      desc: "Wake up with breathtaking sea views.",
      icon: "🌊",
    },
    {
      title: "Fine Dining",
      desc: "World-class chefs and gourmet meals.",
      icon: "🍽️",
    },
    {
      title: "Free WiFi",
      desc: "High-speed internet across the resort.",
      icon: "📶",
    },
    {
      title: "Airport Pickup",
      desc: "Smooth and comfortable travel experience.",
      icon: "🚕",
    },
  ];

  return (
    <section className="section">
      <div className="container">
        
        <h2 className="section-title">
          Resort Amenities
        </h2>

        <p className="section-subtitle">
          Everything you need for a perfect luxury stay experience.
        </p>

        <div className="grid-3">
          {features.map((item) => (
            <div key={item.title} className="card">
              
              <div style={{ fontSize: "2rem" }} aria-hidden="true">
                {item.icon}
              </div>

              <h3 className="card-title">
                {item.title}
              </h3>

              <p className="card-text">
                {item.desc}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}