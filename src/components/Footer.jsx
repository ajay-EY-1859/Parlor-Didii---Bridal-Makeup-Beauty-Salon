import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, Linkedin, Globe, ArrowUp } from 'lucide-react';
import axios from 'axios';

const iconMap = { Instagram, Facebook, Twitter, Youtube, Linkedin, Globe };

const defaultSocial = [
  { platform: 'Instagram', url: 'https://instagram.com/', icon: 'Instagram' },
  { platform: 'Facebook', url: 'https://facebook.com/', icon: 'Facebook' },
];

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const [socialLinks, setSocialLinks] = useState(defaultSocial);
  const [contactInfo, setContactInfo] = useState({
    phone: '+91 99999 99999',
    address: 'Mumbai, Maharashtra, India',
    hours: 'Mon-Sat: 10 AM - 8 PM',
  });

  useEffect(() => {
    axios.get('/api/public/site-settings')
      .then(({ data }) => {
        if (data.success && data.settings) {
          if (data.settings.socialLinks?.length) setSocialLinks(data.settings.socialLinks);
          if (data.settings.contactInfo) setContactInfo(data.settings.contactInfo);
        }
      })
      .catch(() => {}); // fallback to defaults
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-dark-text text-white/70">
      {/* Gold top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="inline-block">
              <span className="text-2xl font-heading font-bold text-gradient-pink">Parlor Didii</span>
            </a>
            <p className="font-body text-sm mt-4 leading-relaxed max-w-xs">
              Premium bridal makeup & beauty services. Making every bride feel like royalty since 2015.
            </p>
            {/* Dynamic social links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((s, i) => {
                const Icon = iconMap[s.icon] || Globe;
                return (
                  <a key={i} href={s.url} target="_blank" rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-deep-pink/20 hover:text-deep-pink transition-all duration-300 border border-white/10"
                    aria-label={s.platform}>
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="font-body text-sm hover:text-deep-pink transition-colors duration-300 hover:pl-1">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/login" className="font-body text-sm hover:text-deep-pink transition-colors duration-300 hover:pl-1">
                  Dashboard Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-5">Contact Info</h4>
            <ul className="space-y-3 font-body text-sm">
              <li>📞 {contactInfo.phone}</li>
              <li>📍 {contactInfo.address}</li>
              <li>🕐 {contactInfo.hours}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/40">
            © {new Date().getFullYear()} Parlor Didii. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/40 flex items-center gap-1">
            Created by{' '}
            <span className="text-gold font-semibold hover:text-gold-light transition-colors cursor-default">
              Fairline Tech
            </span>
          </p>
        </div>
      </div>

      {/* Back to top */}
      <button onClick={scrollToTop} className="fixed bottom-6 right-6 w-12 h-12 bg-deep-pink text-white rounded-full shadow-btn flex items-center justify-center hover:bg-deep-pink-hover transition-all duration-300 hover:scale-110 z-40" aria-label="Back to top">
        <ArrowUp size={20} />
      </button>
    </footer>
  );
}
