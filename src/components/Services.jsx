import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import services from '../data/services';

function ServiceCard({ service, index }) {
  const Icon = service.icon;
  const fmt = (p) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(p);
  const msg = encodeURIComponent(`Hi Parlor Didii, I'm interested in your ${service.name} service. Please share details and availability.`);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white rounded-card p-6 sm:p-8 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 border border-transparent hover:border-gold-light/50 overflow-hidden"
    >
      {service.popular && (
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-gold to-gold-light text-white shadow-sm">
            ⭐ Popular
          </span>
        </div>
      )}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-deep-pink via-gold to-deep-pink transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      <div className="w-14 h-14 rounded-2xl bg-light-pink flex items-center justify-center mb-5 group-hover:bg-deep-pink/10 transition-colors duration-300">
        <Icon size={28} className="text-deep-pink" strokeWidth={1.5} />
      </div>
      <h3 className="font-heading text-xl font-semibold text-dark-text mb-3">{service.name}</h3>
      <p className="font-body text-sm text-medium-text leading-relaxed mb-5">{service.description}</p>
      <div className="mb-5">
        <span className="font-heading text-lg font-bold text-gradient-gold">
          {fmt(service.priceMin)} — {fmt(service.priceMax)}
        </span>
      </div>
      <a
        href={`https://wa.me/919999999999?text=${msg}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-deep-pink/5 text-deep-pink border border-deep-pink/20 rounded-btn font-body text-sm font-semibold hover:bg-deep-pink hover:text-white hover:border-deep-pink transition-all duration-300 group-hover:shadow-btn"
      >
        <MessageCircle size={16} />
        Book Now
      </a>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-gradient-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="inline-block font-body text-sm font-semibold text-deep-pink uppercase tracking-widest mb-3">What We Offer</span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-dark-text gold-underline">Our Services</h2>
          <p className="font-body text-medium-text mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            From stunning bridal transformations to rejuvenating skincare — we offer a complete range of beauty services tailored to your needs.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}
