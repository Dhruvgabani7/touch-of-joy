import { motion } from 'framer-motion';
import { Scissors, Sparkles, Droplets, Heart, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const servicesList = [
    {
      id: 1,
      title: "Signature Hair Styling",
      icon: <Scissors className="w-8 h-8 text-primary" />,
      price: "From $85",
      duration: "60-90 min",
      description: "Customized haircuts, blowout, and styling using premium salon products.",
      benefits: ["Consultation included", "Scalp massage", "Premium products"]
    },
    {
      id: 2,
      title: "Bridal & Event Makeup",
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      price: "From $150",
      duration: "90-120 min",
      description: "Flawless, long-lasting makeup application for your most special moments.",
      benefits: ["Airbrush available", "Lash application", "Touch-up kit included"]
    },
    {
      id: 3,
      title: "Advanced Skincare",
      icon: <Droplets className="w-8 h-8 text-primary" />,
      price: "From $120",
      duration: "60-75 min",
      description: "Deep cleansing, exfoliation, and hydration treatments tailored to your skin.",
      benefits: ["Skin analysis", "Custom serums", "LED therapy option"]
    },
    {
      id: 4,
      title: "Luxury Spa Packages",
      icon: <Heart className="w-8 h-8 text-primary" />,
      price: "From $200",
      duration: "2-3 hours",
      description: "The ultimate relaxation experience combining massage, facial, and body care.",
      benefits: ["Full body relaxation", "Aromatherapy", "Complimentary champagne"]
    }
  ];

  const faqs = [
    {
      q: "Do I need to book an appointment in advance?",
      a: "While we accept walk-ins based on availability, we highly recommend booking at least 48 hours in advance to secure your preferred time and stylist."
    },
    {
      q: "What products do you use?",
      a: "We exclusively use premium, cruelty-free, and dermatologically tested luxury brands to ensure the best results without compromising your health."
    },
    {
      q: "What is your cancellation policy?",
      a: "We kindly request a 24-hour notice for any cancellations or rescheduling. Cancellations within 24 hours may be subject to a 50% fee."
    }
  ];

  return (
    <div className="pt-10 pb-24">
      {/* Header */}
      <div className="bg-primary/5 dark:bg-[#111] py-20 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl mb-6"
          >
            Our <span className="gradient-text italic">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-light dark:text-gray-400 max-w-2xl mx-auto"
          >
            Indulge in our curated selection of luxury beauty treatments designed to enhance your natural radiance.
          </motion.p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-8">
          {servicesList.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:bg-primary/10 transition-colors" />
              
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-center">
                  {service.icon}
                </div>
                <div className="text-right">
                  <span className="block text-xl font-heading font-semibold text-primary">{service.price}</span>
                  <span className="text-sm text-text-light dark:text-gray-400">{service.duration}</span>
                </div>
              </div>

              <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
              <p className="text-text-light dark:text-gray-400 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3 mb-8">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-medium">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="btn-secondary w-full inline-block text-center hover:bg-primary hover:text-white dark:hover:text-white transition-colors">
                Book This Service
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl text-center mb-12 font-heading">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-[#1a1a1a] rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm"
            >
              <h4 className="text-lg font-semibold mb-3 flex items-start gap-3">
                <span className="text-primary font-bold">Q.</span>
                {faq.q}
              </h4>
              <p className="text-text-light dark:text-gray-400 pl-7 leading-relaxed">
                {faq.a}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
