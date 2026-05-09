import { motion } from 'framer-motion';
import { Award, Brush, Sparkles, Clock, Heart } from 'lucide-react';

const specializations = [
  { label: 'HD Makeup', icon: Sparkles },
  { label: 'Airbrush Makeup', icon: Brush },
  { label: 'Bridal Specialist', icon: Heart },
  { label: 'Hair Styling', icon: Award },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-gradient-section-alt relative overflow-hidden">
      <div className="absolute top-20 right-0 w-80 h-80 bg-primary-pink/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-60 h-60 bg-gold/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="inline-block font-body text-sm font-semibold text-deep-pink uppercase tracking-widest mb-3">About Us</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-dark-text gold-underline">Meet Parlor Didii</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative">
            <div className="relative w-full max-w-md mx-auto">
              {/* Decorative frame */}
              <div className="absolute -inset-3 bg-gradient-to-br from-gold/30 to-deep-pink/20 rounded-card blur-sm" />
              <div className="absolute -inset-1 bg-gradient-to-br from-gold to-deep-pink rounded-card opacity-20" />
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&h=600&fit=crop"
                alt="Parlor Didii — Professional Makeup Artist"
                className="relative w-full h-auto rounded-card object-cover shadow-card-hover aspect-[4/5]"
              />
              {/* Experience badge */}
              <div className="absolute -bottom-5 -right-5 bg-white rounded-card shadow-card-hover px-5 py-3 flex items-center gap-3">
                <div className="w-11 h-11 bg-gradient-to-br from-deep-pink to-gold rounded-full flex items-center justify-center">
                  <Clock size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-heading text-xl font-bold text-dark-text">10+</p>
                  <p className="font-body text-xs text-medium-text">Years Experience</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-dark-text mb-2">Bridal Makeup Artist & Beauty Expert</h3>
            <div className="w-16 h-1 bg-gradient-to-r from-deep-pink to-gold rounded-full mb-6" />
            <p className="font-body text-medium-text leading-relaxed mb-4">
              With over a decade of experience in the beauty industry, Parlor Didii has transformed thousands of brides into their most radiant selves. Every brushstroke is guided by a passion for perfection and a deep understanding of individual beauty.
            </p>
            <p className="font-body text-medium-text leading-relaxed mb-8">
              Specializing in HD and airbrush bridal makeup, we use only premium international products to ensure your look stays flawless from ceremony to celebration. Your comfort and confidence are our top priority.
            </p>

            {/* Specializations */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {specializations.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-4 py-3 rounded-btn border border-gold-light/30 shadow-sm"
                  >
                    <Icon size={18} className="text-gold flex-shrink-0" />
                    <span className="font-body text-sm font-medium text-dark-text">{s.label}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <a
              href="https://wa.me/919999999999?text=Hi%20Parlor%20Didii%2C%20I'd%20like%20to%20know%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-deep-pink text-white font-body font-semibold rounded-btn shadow-btn hover:bg-deep-pink-hover transition-all duration-300 hover:scale-105"
            >
              Let's Talk ✨
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
