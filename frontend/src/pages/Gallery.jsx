import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Hair', 'Makeup', 'Skincare', 'Nails'];

  const images = [
    { id: 1, category: 'Hair', src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800', alt: 'Signature Blowout' },
    { id: 2, category: 'Makeup', src: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800', alt: 'Bridal Makeup' },
    { id: 3, category: 'Skincare', src: 'https://images.unsplash.com/photo-1615397329246-88abebdc1913?auto=format&fit=crop&q=80&w=800', alt: 'Facial Treatment' },
    { id: 4, category: 'Hair', src: 'https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&q=80&w=800', alt: 'Hair Coloring' },
    { id: 5, category: 'Nails', src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800', alt: 'Luxury Manicure' },
    { id: 6, category: 'Makeup', src: 'https://images.unsplash.com/photo-1512496115851-a52fbdd14678?auto=format&fit=crop&q=80&w=800', alt: 'Evening Glamour' },
    { id: 7, category: 'Hair', src: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800', alt: 'Balayage & Highlights' },
    { id: 8, category: 'Skincare', src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800', alt: 'Hydrating Mask' },
    { id: 9, category: 'Nails', src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800', alt: 'Gel Extensions' },
    { id: 10, category: 'Makeup', src: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800', alt: 'Soft Glam' },
    { id: 11, category: 'Skincare', src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800', alt: 'Glow Serum' },
    { id: 12, category: 'Hair', src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800', alt: 'Keratin Treatment' },
  ];

  const filteredImages = filter === 'All' ? images : images.filter(img => img.category === filter);

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="pt-28 pb-16 text-center relative overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-pink-200/30 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-badge mb-6 inline-flex">
            <Sparkles className="w-3.5 h-3.5" /> Portfolio
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-6xl font-bold mb-4">
            Our <span className="gradient-text italic">Gallery</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-light)' }}>
            Discover the transformations and artistry behind our luxury beauty services.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === cat
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg shadow-pink-300/30'
                  : 'bg-white dark:bg-white/10 shadow-sm hover:shadow-md hover:bg-pink-50 dark:hover:bg-pink-900/20'
              }`}
              style={filter !== cat ? { color: 'var(--text-light)' } : {}}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative overflow-hidden rounded-2xl group break-inside-avoid shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-900/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-5">
                  <span className="text-pink-200 text-xs font-semibold uppercase tracking-wider mb-1">
                    {img.category}
                  </span>
                  <h3 className="text-white text-lg font-bold">
                    {img.alt}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Gallery;
