export default function Rooms() {
  const rooms = [
    {
      title: "Deluxe Room",
      price: "$120 / night",
      desc: "Comfortable room with modern amenities and garden view.",
      image: "/room1.jpg",
    },
    {
      title: "Family Suite",
      price: "$220 / night",
      desc: "Spacious suite perfect for families with ocean view.",
      image: "/room2.jpg",
    },
    {
      title: "Ocean Villa",
      price: "$350 / night",
      desc: "Private villa with direct access to beach and pool.",
      image: "/room3.jpg",
    },
  ];

  return (
    <section className="section">
      <div className="container">

        <h2 className="section-title">
          Our Rooms
        </h2>

        <p className="section-subtitle">
          Choose the perfect stay for your vacation.
        </p>

        <div className="grid-3">
          {rooms.map((room) => (
            <div key={room.title} className="room-card">

              <div
                className="room-image"
                style={{ backgroundImage: `url(${room.image})` }}
              />

              <div className="room-content">

                <h3 className="room-title">
                  {room.title}
                </h3>

                <div className="room-price">
                  {room.price}
                </div>

                <p className="room-desc">
                  {room.desc}
                </p>

                <button className="room-btn">
                  Book Now
                </button>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}