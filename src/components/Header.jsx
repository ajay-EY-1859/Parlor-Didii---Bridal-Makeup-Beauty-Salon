import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section detection via IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -80% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-nav py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2 group"
        >
          <span className="text-2xl md:text-3xl font-heading font-bold text-gradient-pink">
            Parlor Didii
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`relative font-body text-sm font-medium tracking-wide uppercase transition-colors duration-300 ${
                activeSection === link.href.slice(1)
                  ? 'text-deep-pink'
                  : isScrolled
                  ? 'text-dark-text hover:text-deep-pink'
                  : 'text-dark-text/80 hover:text-deep-pink'
              }`}
            >
              {link.label}
              {activeSection === link.href.slice(1) && (
                <motion.span
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-deep-pink to-gold rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
          <a
            href="tel:+919999999999"
            className="flex items-center gap-2 bg-deep-pink text-white px-4 py-2 rounded-btn font-body text-sm font-semibold shadow-btn hover:bg-deep-pink-hover transition-all duration-300 hover:scale-105"
          >
            <Phone size={16} />
            Call Now
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden relative z-50 p-2 text-dark-text"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Slide-out Drawer */}
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white z-40 md:hidden shadow-2xl"
            >
              <div className="flex flex-col pt-24 px-8 gap-2">
                {/* Decorative top line */}
                <div className="absolute top-8 left-8 right-8">
                  <span className="text-xl font-heading font-bold text-gradient-pink">
                    Parlor Didii
                  </span>
                  <div className="w-12 h-0.5 bg-gradient-to-r from-deep-pink to-gold mt-2 rounded-full" />
                </div>

                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className={`py-3 px-4 rounded-lg font-body text-base font-medium transition-all duration-300 ${
                      activeSection === link.href.slice(1)
                        ? 'bg-light-pink text-deep-pink'
                        : 'text-dark-text hover:bg-light-pink hover:text-deep-pink'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                ))}

                {/* CTA in mobile menu */}
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href="tel:+919999999999"
                    className="flex items-center justify-center gap-2 bg-deep-pink text-white px-6 py-3 rounded-btn font-body text-sm font-semibold shadow-btn hover:bg-deep-pink-hover transition-all"
                  >
                    <Phone size={18} />
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/919999999999?text=Hi%20Parlor%20Didii%2C%20I'm%20interested%20in%20booking%20your%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-whatsapp text-white px-6 py-3 rounded-btn font-body text-sm font-semibold hover:bg-whatsapp-hover transition-all"
                  >
                    Book on WhatsApp
                  </a>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
