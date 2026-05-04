import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Services", path: "/services" },
    { label: "About", path: "/about" },
    // { label: "Technology", path: "/technology" },
    { label: "Gallery", path: "/gallery" },
    { label: "Testimonials", path: "/testimonials" },
    { label: "Pricing", path: "/pricing" },
    { label: "Contact", path: "/contact" },
  ];

  const getLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-light transition-colors duration-300 ${
      isActive ? "text-accent" : "text-accent/70 hover:text-accent"
    }`;

  return (
    <header>
      <nav
        aria-label="Main navigation"
        className="fixed w-full bg-white/95 backdrop-blur-md z-50 border-b border-secondary/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link
              to="/"
              className="flex items-center"
              aria-label="Luminé – go to homepage"
            >
              <span className="text-2xl font-light tracking-tight text-accent hover:text-accent/80 transition-colors">
                eluxeskin
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.path}
                  className={getLinkClass}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/book"
                className="px-6 py-2 bg-accent text-white text-sm font-light rounded-sm hover:bg-accent/90 transition-colors duration-300"
              >
                Book Now
              </Link>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-accent"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {isOpen && (
            <div className="md:hidden pb-4 border-t border-secondary/30">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.path}
                  className={({ isActive }) =>
                    `block py-2 text-sm font-light transition-colors ${
                      isActive
                        ? "text-accent"
                        : "text-accent/70 hover:text-accent"
                    }`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/book"
                className="block w-full mt-4 px-6 py-2 bg-accent text-white text-sm font-light rounded-sm hover:bg-accent/90 transition-colors duration-300 text-center"
                onClick={() => setIsOpen(false)}
              >
                Book Now
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
