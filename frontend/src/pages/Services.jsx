import { motion } from 'framer-motion';
import { Scissors, Sparkles, Droplets, Heart, CheckCircle2, Flower2, Star, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Services = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const servicesList = [
    {
      icon: <Scissors className="w-7 h-7" />,
      title: "Signature Hair Styling",
      price: "From $85",
      duration: "60-90 min",
      description: "Customized haircuts, blowout, and styling using premium salon products.",
      benefits: ["Consultation included", "Scalp massage", "Premium products"],
      color: "from-pink-400 to-rose-400"
    },
    {
      icon: <Sparkles className="w-7 h-7" />,
      title: "Bridal & Event Makeup",
      price: "From $150",
      duration: "90-120 min",
      description: "Flawless, long-lasting makeup application for your most special moments.",
      benefits: ["Airbrush available", "Lash application", "Touch-up kit included"],
      color: "from-purple-400 to-pink-400"
    },
    {
      icon: <Droplets className="w-7 h-7" />,
      title: "Advanced Skincare",
      price: "From $120",
      duration: "60-75 min",
      description: "Deep cleansing, exfoliation, and hydration treatments tailored to your skin.",
      benefits: ["Skin analysis", "Custom serums", "LED therapy option"],
      color: "from-pink-400 to-fuchsia-400"
    },
    {
      icon: <Heart className="w-7 h-7" />,
      title: "Luxury Spa Packages",
      price: "From $200",
      duration: "2-3 hours",
      description: "The ultimate relaxation experience combining massage, facial, and body care.",
      benefits: ["Full body relaxation", "Aromatherapy", "Complimentary champagne"],
      color: "from-rose-400 to-purple-400"
    },
    {
      icon: <Flower2 className="w-7 h-7" />,
      title: "Nail Art & Care",
      price: "From $45",
      duration: "45-60 min",
      description: "Gel extensions, manicures, pedicures, and stunning custom nail art designs.",
      benefits: ["200+ shades", "Gel & acrylic options", "Hand massage included"],
      color: "from-fuchsia-400 to-pink-400"
    },
    {
      icon: <Palette className="w-7 h-7" />,
      title: "Hair Coloring",
      price: "From $130",
      duration: "2-3 hours",
      description: "Balayage, highlights, ombre, and custom color blending by color experts.",
      benefits: ["Color consultation", "Damage-free dyes", "Toner included"],
      color: "from-pink-400 to-purple-400"
    },
  ];

  const faqs = [
    { q: "Do I need to book an appointment in advance?", a: "While we accept walk-ins based on availability, we highly recommend booking at least 48 hours in advance to secure your preferred time and stylist." },
    { q: "What products do you use?", a: "We exclusively use premium, cruelty-free, and dermatologically tested luxury brands to ensure the best results without compromising your health or the environment." },
    { q: "What is your cancellation policy?", a: "We kindly request a 24-hour notice for cancellations or rescheduling. Cancellations within 24 hours may be subject to a 50% fee." },
    { q: "Do you offer group packages?", a: "Yes! We offer special packages for bridal parties, birthdays, and girls' day out events. Contact us for custom group pricing." },
  ];

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="pt-28 pb-16 text-center relative overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
        <div className="absolute top-0 right-0 w-80 h-80 bg-pink-200/30 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-badge mb-6 inline-flex">
            <Sparkles className="w-3.5 h-3.5" /> Our Expertise
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-6xl font-bold mb-4">
            Luxury <span className="gradient-text italic">Services</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-light)' }}>
            Indulge in our curated selection of treatments designed to enhance your natural radiance.
          </motion.p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {servicesList.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-card p-8 group hover:-translate-y-2 transition-all duration-400 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-full" style={{ backgroundImage: `linear-gradient(to bottom left, var(--tw-gradient-stops))` }} />

              <div className="flex justify-between items-start mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <div className="text-right">
                  <span className="block text-2xl font-bold gradient-text">{service.price}</span>
                  <span className="text-xs font-medium" style={{ color: 'var(--text-light)' }}>{service.duration}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-light)' }}>
                {service.description}
              </p>

              <ul className="space-y-2.5 mb-8">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4 text-pink-500 shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="btn-secondary w-full text-center !text-xs">
                Book This Service
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <span className="section-badge mb-4 inline-flex"><Star className="w-3.5 h-3.5" /> FAQ</span>
          <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full text-left px-6 py-5 flex justify-between items-center gap-4"
              >
                <span className="font-semibold text-sm">{faq.q}</span>
                <span className={`text-pink-500 text-xl transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              {openFaq === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="px-6 pb-5"
                >
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-light)' }}>{faq.a}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
