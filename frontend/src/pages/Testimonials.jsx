import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1, name: "Eleanor Vance", role: "Bride-to-be",
      content: "The AI Beauty Advisor was spot on! It recommended a pre-wedding skincare routine that completely cleared my skin. The actual bridal makeup was flawless and lasted all day. Simply the best luxury salon experience!",
      rating: 5, image: "https://i.pravatar.cc/150?img=1"
    },
    {
      id: 2, name: "Sophia Martinez", role: "Regular Client",
      content: "I've been coming to Touch Of Joy for over a year. The personalized attention is unmatched. Every stylist here is a true artist. My hair has never looked or felt healthier!",
      rating: 5, image: "https://i.pravatar.cc/150?img=5"
    },
    {
      id: 3, name: "Olivia Chen", role: "Fashion Model",
      content: "As someone who needs their look perfect constantly, I only trust this salon. The serene environment is my escape, and the glass skin facial is an absolute game-changer.",
      rating: 5, image: "https://i.pravatar.cc/150?img=9"
    },
    {
      id: 4, name: "Ava Thompson", role: "Event Planner",
      content: "Every bridal party I've sent here has come back glowing! The team is professional, the ambiance is dreamy, and the AI recommendations are genuinely useful. 10/10!",
      rating: 5, image: "https://i.pravatar.cc/150?img=16"
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="pb-24 min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-pink-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-purple-200/20 rounded-full blur-3xl" />

      {/* Header */}
      <div className="pt-28 pb-16 text-center relative z-10" style={{ background: 'var(--bg-secondary)' }}>
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-badge mb-6 inline-flex">
          <Sparkles className="w-3.5 h-3.5" /> Testimonials
        </motion.span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-6xl font-bold">
          Client <span className="gradient-text italic">Love</span> 💕
        </motion.h1>
      </div>

      {/* Testimonial Slider */}
      <div className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="max-w-4xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-10 md:p-16 text-center relative"
            >
              <Quote className="absolute top-8 left-8 w-12 h-12 text-pink-200 dark:text-pink-900/30" />

              <div className="flex justify-center mb-6 gap-1 text-pink-400">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              <p className="text-lg md:text-xl leading-relaxed font-medium mb-10 italic" style={{ color: 'var(--text-light)' }}>
                "{testimonials[currentIndex].content}"
              </p>

              <div className="flex items-center justify-center gap-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-14 h-14 rounded-full border-3 border-pink-300 object-cover shadow-md"
                />
                <div className="text-left">
                  <h4 className="font-bold text-base">{testimonials[currentIndex].name}</h4>
                  <span className="text-sm text-pink-500 font-medium">{testimonials[currentIndex].role}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button onClick={prev} className="w-11 h-11 rounded-full glass-card flex items-center justify-center hover:bg-pink-50 dark:hover:bg-pink-900/20 text-pink-500 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-8 bg-gradient-to-r from-pink-500 to-purple-500' : 'w-2 bg-pink-200 dark:bg-pink-800'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-11 h-11 rounded-full glass-card flex items-center justify-center hover:bg-pink-50 dark:hover:bg-pink-900/20 text-pink-500 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
