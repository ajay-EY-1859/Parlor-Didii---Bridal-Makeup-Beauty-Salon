import { motion } from 'framer-motion';
import { MessageCircle, Phone, MapPin, Clock, Instagram, Send } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/919999999999?text=Hi%20Parlor%20Didii%2C%20I%27m%20interested%20in%20booking%20your%20services.%20Please%20share%20available%20dates.';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+91 99999 99999', href: 'tel:+919999999999' },
  { icon: MapPin, label: 'Location', value: 'Mumbai, Maharashtra, India', href: '#' },
  { icon: Clock, label: 'Hours', value: 'Mon-Sat: 10 AM - 8 PM', href: null },
  { icon: Instagram, label: 'Instagram', value: '@parlordidii', href: 'https://instagram.com/' },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-text via-[#1a1a2e] to-dark-text" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-deep-pink/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gold/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
          <span className="inline-block font-body text-sm font-semibold text-deep-pink uppercase tracking-widest mb-3">Get In Touch</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Book Your Appointment</h2>
          <p className="font-body text-white/60 max-w-xl mx-auto text-lg">Ready to look your absolute best? Reach out and let's create your dream look together.</p>
        </motion.div>

        {/* WhatsApp CTA */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-14">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-whatsapp text-white font-body text-lg font-bold rounded-card shadow-2xl hover:bg-whatsapp-hover transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(37,211,102,0.3)]"
          >
            <MessageCircle size={28} className="group-hover:animate-pulse" />
            Book on WhatsApp
            <Send size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="font-body text-white/40 text-sm mt-4">Typically responds within 1 hour</p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map((info, i) => {
            const Icon = info.icon;
            const Tag = info.href ? 'a' : 'div';
            const linkProps = info.href ? { href: info.href, target: info.href.startsWith('http') ? '_blank' : undefined, rel: info.href.startsWith('http') ? 'noopener noreferrer' : undefined } : {};
            return (
              <motion.div key={info.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Tag {...linkProps} className="block glass-card bg-white/5 rounded-card p-6 text-center hover:bg-white/10 transition-all duration-300 border border-white/10 cursor-pointer">
                  <div className="w-12 h-12 bg-gradient-to-br from-deep-pink/20 to-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={22} className="text-gold" />
                  </div>
                  <p className="font-body text-xs text-white/40 uppercase tracking-wider mb-1">{info.label}</p>
                  <p className="font-body text-sm text-white/80 font-medium">{info.value}</p>
                </Tag>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
