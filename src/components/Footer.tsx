export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-grid">

          <div>
            <h3 className="footer-title">Paradise Resort</h3>
            <p className="footer-text">
              Luxury stay experience with world-class comfort, nature, and hospitality.
            </p>
          </div>

          <div>
            <h3 className="footer-title">Quick Links</h3>
            <a className="footer-link" href="#">Home</a>
            <a className="footer-link" href="#">Rooms</a>
            <a className="footer-link" href="#">Gallery</a>
            <a className="footer-link" href="#">Contact</a>
          </div>

          <div>
            <h3 className="footer-title">Contact</h3>
            <p className="footer-text">Email: info@resort.com</p>
            <p className="footer-text">Phone: +880 123 456 789</p>
            <p className="footer-text">Dhaka, Bangladesh</p>
          </div>

          <div>
            <h3 className="footer-title">Follow Us</h3>
            <a className="footer-link" href="#">Facebook</a>
            <a className="footer-link" href="#">Instagram</a>
            <a className="footer-link" href="#">Twitter</a>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Paradise Resort. All rights reserved.
        </div>

      </div>
    </footer>
  );
}