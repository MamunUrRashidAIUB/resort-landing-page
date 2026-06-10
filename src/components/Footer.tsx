export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* TOP GRID */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white">
              Paradise Resort
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Luxury stay experience with world-class comfort, nature, and hospitality.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">
              Quick Links
            </h4>

            <ul className="space-y-2 text-sm">
              {["Home", "Rooms", "Gallery", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-teal-400 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">
              Contact
            </h4>

            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: info@resort.com</li>
              <li>Phone: +880 123 456 789</li>
              <li>Dhaka, Bangladesh</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">
              Follow Us
            </h4>

            <div className="flex flex-col gap-2 text-sm">
              {["Facebook", "Instagram", "Twitter"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-400 hover:text-teal-400 transition"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="mt-14 border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} Paradise Resort. All rights reserved.
          </p>

          <div className="flex gap-4 text-sm">
            <a className="text-gray-500 hover:text-teal-400 transition" href="#">
              Privacy
            </a>
            <a className="text-gray-500 hover:text-teal-400 transition" href="#">
              Terms
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}