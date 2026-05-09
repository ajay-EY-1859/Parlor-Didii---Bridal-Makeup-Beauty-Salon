import { motion } from 'framer-motion';
import { Sparkles, ArrowDown } from 'lucide-react';
import { useEffect, useRef } from 'react';

// Floating particles component
function FloatingParticles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 6 + 4,
    delay: Math.random() * 4,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, rgba(212,175,55,0.6) 0%, transparent 70%)`,
          }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.2, 0.8, 0.2],
            scale: [0.8, 1.3, 0.8],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const scrollToServices = (e) => {
    e.preventDefault();
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative gradient blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-deep-pink/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-pink/20 rounded-full blur-3xl" />

      <FloatingParticles />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm px-5 py-2 rounded-full mb-8 border border-gold-light/50"
        >
          <Sparkles size={16} className="text-gold" />
          <span className="font-body text-sm font-medium text-dark-text/80 tracking-wide">
            Bridal Makeup Artist & Beauty Expert
          </span>
          <Sparkles size={16} className="text-gold" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-dark-text leading-[1.1] mb-6"
        >
          Elegant{' '}
          <span className="text-gradient-pink">Beauty</span>
          <br />
          Timeless{' '}
          <span className="text-gradient-gold">Grace</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-lg sm:text-xl md:text-2xl text-medium-text max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Your Dream Bridal Look Starts Here — Premium makeup, hair styling &
          beauty services for your most special moments.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://wa.me/919999999999?text=Hi%20Parlor%20Didii%2C%20I'm%20interested%20in%20booking%20your%20services.%20Please%20share%20available%20dates."
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 bg-deep-pink text-white font-body font-semibold text-lg rounded-btn shadow-btn hover:bg-deep-pink-hover transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <span className="relative z-10">Book Now</span>
            <div className="absolute inset-0 rounded-btn bg-gradient-to-r from-deep-pink to-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10"> ✨</span>
          </a>
          <button
            onClick={scrollToServices}
            className="group px-8 py-4 bg-white/70 backdrop-blur-sm text-dark-text font-body font-semibold text-lg rounded-btn border-2 border-gold-light hover:border-gold hover:bg-white transition-all duration-300 hover:scale-105 hover:shadow-card"
          >
            View Services
            <ArrowDown
              size={18}
              className="inline-block ml-2 group-hover:translate-y-1 transition-transform"
            />
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 sm:gap-12"
        >
          {[
            { number: '10+', label: 'Years Experience' },
            { number: '2000+', label: 'Happy Brides' },
            { number: '50+', label: 'Services' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-3xl sm:text-4xl font-bold text-gradient-pink">
                {stat.number}
              </p>
              <p className="font-body text-sm text-medium-text mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown size={24} className="text-gold/60" />
      </motion.div>
    </section>
  );
}
