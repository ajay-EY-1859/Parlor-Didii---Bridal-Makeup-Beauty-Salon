import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import galleryData from '../data/gallery';

const categories = [
  { key: 'all', label: 'All' },
  { key: 'bridal', label: 'Bridal' },
  { key: 'party', label: 'Party' },
  { key: 'hair', label: 'Hair' },
];

function Lightbox({ image, images, onClose, onNavigate }) {
  const currentIndex = images.findIndex((i) => i.id === image.id);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && currentIndex > 0) onNavigate(images[currentIndex - 1]);
      if (e.key === 'ArrowRight' && currentIndex < images.length - 1) onNavigate(images[currentIndex + 1]);
    },
    [currentIndex, images, onClose, onNavigate]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="lightbox-overlay"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      ref={(el) => el?.focus()}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        className="relative max-w-4xl max-h-[90vh] mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={image.src} alt={image.alt} className="w-full h-auto max-h-[85vh] object-contain rounded-img" />
        <button onClick={onClose} className="absolute -top-12 right-0 text-white/80 hover:text-white transition-colors" aria-label="Close">
          <X size={32} />
        </button>
        <p className="text-white/70 text-center mt-3 font-body text-sm">{image.alt}</p>
        {currentIndex > 0 && (
          <button
            onClick={() => onNavigate(images[currentIndex - 1])}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={24} />
          </button>
        )}
        {currentIndex < images.length - 1 && (
          <button
            onClick={() => onNavigate(images[currentIndex + 1])}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={24} />
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filtered = activeCategory === 'all' ? galleryData : galleryData.filter((i) => i.category === activeCategory);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-gradient-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
          <span className="inline-block font-body text-sm font-semibold text-deep-pink uppercase tracking-widest mb-3">Our Work</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-dark-text gold-underline">Beauty Gallery</h2>
          <p className="font-body text-medium-text mt-6 max-w-2xl mx-auto text-lg">Explore our stunning transformations — each look crafted with care and artistry.</p>
        </motion.div>

        {/* Filters */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-6 py-2.5 rounded-full font-body text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.key
                  ? 'bg-deep-pink text-white shadow-btn'
                  : 'bg-white text-medium-text hover:bg-light-pink hover:text-deep-pink border border-gold-light/30'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="gallery-image relative cursor-pointer group aspect-[3/4] bg-light-pink"
                onClick={() => setLightboxImage(img)}
              >
                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-img flex items-end justify-center pb-4">
                  <div className="flex items-center gap-2 text-white font-body text-sm">
                    <ZoomIn size={16} />
                    <span>View</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <Lightbox image={lightboxImage} images={filtered} onClose={() => setLightboxImage(null)} onNavigate={setLightboxImage} />
        )}
      </AnimatePresence>
    </section>
  );
}
