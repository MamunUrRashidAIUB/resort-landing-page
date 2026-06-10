export default function Navbar() {
    const navLinks = ["Home", "Rooms", "Amentities", "Gallery","Contact"];
  return (
    
    <header className="navbar">
      <div className="container h-full flex items-center justify-between">
        
        <div className="logo">
          Paradise Resort
        </div>

        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="nav-link"
            >
              {link}
            </a>
          ))}
        </nav>

        <button className="btn-primary hidden md:block">
          Book Now
        </button>

        <button className="md:hidden text-2xl">
          ☰
        </button>

      </div>
    </header>
  );
}