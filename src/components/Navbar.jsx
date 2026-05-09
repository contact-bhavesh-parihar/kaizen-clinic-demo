import { useState, useEffect, useRef } from "react";

const navLinks = [
  { label: "Home", target: "hero" },
  { label: "About", target: "about" },
  { label: "Our Experts", target: "doctors" },
  { label: "Services", target: "services" },
  { label: "Contact", target: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const scrollTo = (id) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      ref={menuRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-clinic-black/95 backdrop-blur-md shadow-lg shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-3 group text-left"
          >
            <div className="w-10 h-10 rounded-full border-2 border-clinic-gold flex items-center justify-center flex-shrink-0">
              <span className="font-serif text-clinic-gold text-lg font-bold">
                KP
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-clinic-gold text-xl tracking-wider font-semibold leading-tight">
                KAIZEN PHYSIOTHERAPY
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => scrollTo(link.target)}
                className="text-clinic-text/80 hover:text-clinic-gold transition-colors duration-300 text-sm tracking-wide uppercase relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-clinic-gold transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 px-4 py-2.5 border border-clinic-gold/40 text-clinic-gold rounded-full text-sm hover:bg-clinic-gold/10 transition-all duration-300"
            >
              <span>📞</span>
              <span>Call Now</span>
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-clinic-gold text-clinic-black rounded-full text-sm font-semibold hover:bg-clinic-gold-light transition-all duration-300"
            >
              <span>💬</span>
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(!isOpen);
            }}
            className="lg:hidden flex flex-col gap-1.5 p-2 group"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-0.5 bg-clinic-gold transition-all duration-300 ${
                isOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-clinic-gold transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-clinic-gold transition-all duration-300 ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-clinic-dark/98 backdrop-blur-md border-t border-clinic-gold/10 px-4 py-6 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => scrollTo(link.target)}
              className="block w-full text-left text-clinic-text/80 hover:text-clinic-gold hover:bg-clinic-gold/5 transition-all duration-300 py-3 px-4 rounded-lg text-sm tracking-wide uppercase"
            >
              {link.label}
            </button>
          ))}
          <div className="flex gap-3 pt-4 px-4">
            <a
              href="tel:+919876543210"
              className="flex-1 flex items-center justify-center gap-2 py-3 border border-clinic-gold/40 text-clinic-gold rounded-full text-sm hover:bg-clinic-gold/10 transition-all duration-300"
            >
              <span>📞</span> Call
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-clinic-gold text-clinic-black rounded-full text-sm font-semibold hover:bg-clinic-gold-light transition-all duration-300"
            >
              <span>💬</span> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
