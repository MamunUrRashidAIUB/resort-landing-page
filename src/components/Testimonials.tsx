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

  return (
    <section className="section">
      <div className="container">

        <h2 className="section-title">
          What Our Guests Say
        </h2>

        <p className="section-subtitle">
          Real experiences from real guests who stayed with us.
        </p>

        <div className="testimonials-grid">
          {reviews.map((review) => (
            <div key={review.name} className="testimonial-card">

              <div className="stars">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>

              <p className="testimonial-text">
                "{review.text}"
              </p>

              <div className="testimonial-name">
                {review.name}
              </div>

              <div className="testimonial-role">
                {review.role}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}