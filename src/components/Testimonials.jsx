import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import testimonials from '../data/testimonials';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % testimonials.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  const t = testimonials[current];

  return (
    <section className="py-20 sm:py-28 bg-gradient-section relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-deep-pink/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-14">
          <span className="inline-block font-body text-sm font-semibold text-deep-pink uppercase tracking-widest mb-3">Testimonials</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-dark-text gold-underline">What Our Clients Say</h2>
        </motion.div>

        <div className="relative" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-card p-8 sm:p-12 shadow-card text-center relative"
            >
              {/* Quote icon */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-gradient-to-br from-deep-pink to-gold rounded-full flex items-center justify-center shadow-lg">
                <Quote size={18} className="text-white" />
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={20} className={i < t.rating ? 'text-gold fill-gold' : 'text-gray-200'} />
                ))}
              </div>

              {/* Quote */}
              <p className="font-body text-lg sm:text-xl text-dark-text leading-relaxed mb-8 italic">"{t.quote}"</p>

              {/* Client info */}
              <div>
                <p className="font-heading text-lg font-semibold text-dark-text">{t.clientName}</p>
                <p className="font-body text-sm text-deep-pink mt-1">{t.service}</p>
                <p className="font-body text-xs text-light-text mt-1">{t.date}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center text-dark-text hover:bg-light-pink hover:text-deep-pink transition-all" aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-deep-pink w-8' : 'bg-gold-light hover:bg-gold'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center text-dark-text hover:bg-light-pink hover:text-deep-pink transition-all" aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
