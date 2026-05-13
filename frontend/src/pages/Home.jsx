import { motion } from 'framer-motion';
import { ArrowRight, Star, Sparkles, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import AiBeautyAdvisor from '../components/sections/AiBeautyAdvisor';

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Beauty Salon" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent dark:from-[#111]/95 dark:via-[#111]/80 dark:to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 tracking-wider uppercase border border-primary/20 backdrop-blur-sm">
                Premium Beauty Experience
              </span>
              <h1 className="text-5xl md:text-7xl mb-6 leading-tight">
                Discover Your <br />
                <span className="gradient-text italic pr-2">True Radiance</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-10 leading-relaxed max-w-2xl">
                Experience unparalleled luxury and personalized care at Touch Of Joy. 
                Where expert artistry meets state-of-the-art AI beauty recommendations.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary flex items-center gap-2 group">
                  Book Appointment
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/services" className="btn-secondary">
                  Explore Services
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="mt-16 flex items-center gap-8">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Client" className="w-12 h-12 rounded-full border-2 border-white dark:border-[#111]" />
                  ))}
                </div>
                <div className="flex flex-col">
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <span className="text-sm font-medium mt-1">Loved by 2,000+ clients</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="bg-white dark:bg-[#1a1a1a] border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-gray-100 dark:divide-gray-800">
            <div className="flex items-center gap-4 justify-center md:justify-start px-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">AI-Powered</h3>
                <p className="text-sm text-text-light dark:text-gray-400">Personalized beauty advice</p>
              </div>
            </div>
            <div className="flex items-center gap-4 justify-center md:justify-start px-4 pt-4 md:pt-0">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Open Daily</h3>
                <p className="text-sm text-text-light dark:text-gray-400">9:00 AM - 8:00 PM</p>
              </div>
            </div>
            <div className="flex items-center gap-4 justify-center md:justify-start px-4 pt-4 md:pt-0">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Beverly Hills</h3>
                <p className="text-sm text-text-light dark:text-gray-400">123 Luxury Avenue</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 bg-gray-50 dark:bg-[#111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=1000" 
                  alt="Spa Treatment" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl z-0" />
              <div className="absolute -top-8 -left-8 w-64 h-64 bg-lavender/20 rounded-full blur-3xl z-0" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl mb-6">
                Elevating Beauty to an <span className="gradient-text italic">Art Form</span>
              </h2>
              <p className="text-lg text-text-light dark:text-gray-400 mb-6 leading-relaxed">
                At Touch Of Joy, we believe every woman deserves to feel confident and beautiful. 
                Our premium salon offers an oasis of relaxation combined with cutting-edge beauty techniques.
              </p>
              <p className="text-lg text-text-light dark:text-gray-400 mb-10 leading-relaxed">
                Whether you're preparing for a special occasion or simply treating yourself to a day of pampering, 
                our expert stylists and advanced AI tools ensure you receive exactly what you need.
              </p>
              <ul className="space-y-4 mb-10">
                {['Premium, clean beauty products', 'Highly trained & certified professionals', 'Serene, luxurious environment'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Advisor Section */}
      <AiBeautyAdvisor />

    </div>
  );
};

export default Home;
