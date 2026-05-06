import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronRight } from "lucide-react";
import { NavLink, Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Training", href: "/training" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavLinkClick = () => setMobileMenuOpen(false);

  const scrolled = isScrolled || location.pathname !== "/";

  return (
    <nav
      className={`fixed top-0 lg:top-10 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? "lg:top-0 py-3 bg-white/90 backdrop-blur-lg shadow-sm border-b border-border"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/">
          <img
            src="https://i.ibb.co/KjqgY0J2/Whats-App-Image-2026-04-05-at-10-26-17-PM.jpg"
            alt="Apexora Medical Billing Logo"
            className="h-12 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 + 0.2, duration: 0.4 }}
            >
              <NavLink
                to={link.href}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors relative group ${
                    isActive ? "text-primary" : "text-secondary hover:text-primary"
                  }`
                }
                onClick={handleNavLinkClick}
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-primary rounded-full transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}
        </div>

        {/* Desktop CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="hidden lg:block"
        >
          <Link to="/contact" className="btn-primary py-2.5 px-6 text-sm">
            Let's Connect
            <ChevronRight size={15} />
          </Link>
        </motion.div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-secondary hover:text-primary transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-white border-t border-border overflow-hidden shadow-lg"
          >
            <div className="flex flex-col p-6 gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  onClick={handleNavLinkClick}
                  className={({ isActive }) =>
                    `text-base font-semibold py-3 px-4 rounded-xl transition-colors ${
                      isActive
                        ? "text-primary bg-primary/5"
                        : "text-secondary hover:text-primary hover:bg-surface"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary justify-center mt-3"
              >
                Book Free Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
