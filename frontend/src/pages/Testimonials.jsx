import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Eleanor Vance",
      role: "Bride-to-be",
      content: "The AI Beauty Advisor was spot on! It recommended a pre-wedding skincare routine that completely cleared my skin. The actual bridal makeup was flawless and lasted all day. Simply the best luxury salon experience I've ever had.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=1"
    },
    {
      id: 2,
      name: "Sophia Martinez",
      role: "Regular Client",
      content: "I've been coming to Touch Of Joy for over a year now. The personalized attention is unmatched. Every stylist here is a true artist. My hair has never looked or felt healthier since I started my customized treatment plan.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=5"
    },
    {
      id: 3,
      name: "Olivia Chen",
      role: "Fashion Model",
      content: "As someone who needs their hair and makeup perfect constantly, I only trust this salon. The serene environment is my escape from the busy city, and the glass skin facial is an absolute game-changer.",
      rating: 5,
      image: "https://i.pravatar.cc/150?img=9"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="pt-10 pb-24 min-h-screen flex flex-col justify-center relative overflow-hidden bg-white dark:bg-[#111]">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-lavender/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 w-full">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl mb-16"
        >
          Client <span className="gradient-text italic">Love</span>
        </motion.h1>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="glass-card p-10 md:p-16 rounded-3xl relative"
            >
              <Quote className="absolute top-10 left-10 w-16 h-16 text-primary/10 -z-10" />
              
              <div className="flex justify-center mb-6 text-yellow-400">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-current" />
                ))}
              </div>

              <p className="text-xl md:text-2xl text-text-light dark:text-gray-300 leading-relaxed font-medium mb-10 italic">
                "{testimonials[currentIndex].content}"
              </p>

              <div className="flex items-center justify-center gap-4">
                <img 
                  src={testimonials[currentIndex].image} 
                  alt={testimonials[currentIndex].name} 
                  className="w-16 h-16 rounded-full border-2 border-primary object-cover"
                />
                <div className="text-left">
                  <h4 className="font-heading font-semibold text-lg">{testimonials[currentIndex].name}</h4>
                  <span className="text-sm text-text-light dark:text-gray-400">{testimonials[currentIndex].role}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    i === currentIndex ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-700'
                  }`}
                />
              ))}
            </div>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
