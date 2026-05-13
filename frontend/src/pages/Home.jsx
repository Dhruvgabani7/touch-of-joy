import { motion } from 'framer-motion';
import { ArrowRight, Star, Sparkles, Clock, MapPin, Heart, Scissors, Droplets, Flower2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import AiBeautyAdvisor from '../components/sections/AiBeautyAdvisor';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }
  })
};

const Home = () => {
  const services = [
    { icon: <Scissors className="w-6 h-6" />, title: 'Hair Styling', price: 'From $85', desc: 'Cuts, blowouts, and bridal hairdos crafted by experts.' },
    { icon: <Sparkles className="w-6 h-6" />, title: 'Bridal Makeup', price: 'From $150', desc: 'Flawless, long-lasting looks for your most special day.' },
    { icon: <Droplets className="w-6 h-6" />, title: 'Skincare', price: 'From $120', desc: 'Deep cleansing facials and glow treatments.' },
    { icon: <Heart className="w-6 h-6" />, title: 'Spa & Relaxation', price: 'From $200', desc: 'Full body relaxation with aromatherapy.' },
    { icon: <Flower2 className="w-6 h-6" />, title: 'Nail Art', price: 'From $45', desc: 'Gel extensions, manicures, and creative nail art.' },
    { icon: <Star className="w-6 h-6" />, title: 'Party Makeup', price: 'From $90', desc: 'Stunning glamour looks for any occasion.' },
  ];

  const stats = [
    { number: '2,500+', label: 'Happy Clients' },
    { number: '15+', label: 'Expert Stylists' },
    { number: '50+', label: 'Luxury Services' },
    { number: '5★', label: 'Average Rating' },
  ];

  return (
    <div className="w-full">

      {/* ═══════════ HERO SECTION ═══════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-salon.png"
            alt="Touch Of Joy Salon"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/40 dark:from-[#1a1015]/95 dark:via-[#1a1015]/85 dark:to-[#1a1015]/50" />
        </div>

        {/* Floating Blobs */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-pink-300/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-60 h-60 bg-purple-300/20 rounded-full blur-3xl animate-float-delayed" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-32">
          <div className="max-w-2xl">
            <motion.div variants={fadeUp} initial="hidden" animate="visible">
              <span className="section-badge mb-6 inline-flex">
                <Heart className="w-3.5 h-3.5" />
                Premium Beauty Experience
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] mb-6"
            >
              Where Beauty
              <br />
              Meets <span className="gradient-text italic">Joy</span>
              <span className="inline-block ml-2">✨</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="text-lg md:text-xl mb-10 leading-relaxed max-w-xl"
              style={{ color: 'var(--text-light)' }}
            >
              Experience unparalleled luxury and personalized care at our exclusive
              beauty studio. AI-powered recommendations, world-class stylists.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="flex flex-wrap gap-4"
            >
              <Link to="/contact" className="btn-primary group">
                Book Appointment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="btn-secondary">
                Explore Services
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="mt-14 flex items-center gap-6"
            >
              <div className="flex -space-x-3">
                {[1, 5, 9, 14].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/80?img=${i}`}
                    alt="Client"
                    className="w-10 h-10 rounded-full border-2 border-white dark:border-[#1a1015] object-cover"
                  />
                ))}
              </div>
              <div>
                <div className="flex text-pink-400 gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-sm font-medium mt-0.5 block" style={{ color: 'var(--text-light)' }}>
                  Loved by 2,500+ happy clients
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════ STATS BAR ═══════════ */}
      <section className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl font-bold gradient-text">{stat.number}</p>
                <p className="text-sm mt-1" style={{ color: 'var(--text-light)' }}>{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════ ABOUT SECTION ═══════════ */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-100/40 dark:bg-pink-900/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-pink-200/30 dark:shadow-pink-900/20">
                <img
                  src="/images/salon-about.png"
                  alt="Our Salon"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              {/* Decorative frame */}
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-pink-200 dark:border-pink-800/30 rounded-3xl -z-10" />
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-pink-400 to-purple-400 rounded-2xl flex items-center justify-center z-20 shadow-lg animate-float">
                <span className="text-white text-2xl font-bold">10+</span>
              </div>
              <p className="absolute -top-4 -left-4 mt-16 ml-1 text-[10px] font-medium text-white uppercase tracking-wider z-20">Years</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="section-badge mb-6 inline-flex">
                <Sparkles className="w-3.5 h-3.5" />
                Our Story
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Elevating Beauty
                <br />
                to an <span className="gradient-text italic">Art Form</span>
              </h2>
              <p className="text-lg leading-relaxed mb-6" style={{ color: 'var(--text-light)' }}>
                At Touch Of Joy, we believe every woman deserves to feel confident and beautiful.
                Our premium salon offers an oasis of relaxation combined with cutting-edge beauty techniques.
              </p>
              <p className="text-lg leading-relaxed mb-8" style={{ color: 'var(--text-light)' }}>
                Whether you're preparing for a special occasion or simply treating yourself to a day of pampering,
                our expert stylists and advanced AI tools ensure you receive exactly what you need.
              </p>

              <div className="space-y-4">
                {['Premium, clean beauty products', 'Certified & experienced professionals', 'AI-powered personalized care'].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICES PREVIEW ═══════════ */}
      <section className="py-28" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-badge mb-6 inline-flex"
            >
              <Sparkles className="w-3.5 h-3.5" />
              What We Offer
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Our Luxury <span className="gradient-text italic">Services</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg max-w-2xl mx-auto"
              style={{ color: 'var(--text-light)' }}
            >
              Indulge in our curated selection of premium beauty treatments designed to enhance your natural radiance.
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-7 group hover:-translate-y-2 transition-all duration-400 cursor-pointer relative overflow-hidden"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/0 to-purple-500/0 group-hover:from-pink-500/5 group-hover:to-purple-500/5 transition-all duration-500 rounded-[1.25rem]" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30 flex items-center justify-center mb-5 text-pink-500 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>

                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold">{service.title}</h3>
                    <span className="text-sm font-bold text-pink-500">{service.price}</span>
                  </div>

                  <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-light)' }}>
                    {service.desc}
                  </p>

                  <Link
                    to="/services"
                    className="text-sm font-semibold text-pink-500 flex items-center gap-1.5 group-hover:gap-3 transition-all"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-secondary">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ AI BEAUTY ADVISOR ═══════════ */}
      <AiBeautyAdvisor />

      {/* ═══════════ CTA SECTION ═══════════ */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-90" />
        <div className="absolute inset-0">
          <img src="/images/salon-services.png" alt="" className="w-full h-full object-cover opacity-20 mix-blend-overlay" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Glow? ✨
            </h2>
            <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
              Book your personalized beauty experience today and let our experts bring out the best version of you.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-pink-600 rounded-full font-bold text-sm uppercase tracking-wider shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <Heart className="w-4 h-4" />
              Book Your Appointment
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
