import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Loader2, Sparkles, Heart, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  service: z.string().min(1, "Please select a service"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  message: z.string().optional(),
});

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await api.post('/api/appointments', {
        name: data.name, email: data.email, phone: data.phone,
        service: data.service, date: data.date, time: data.time
      });

      if (data.message) {
        await api.post('/api/contact', {
          name: data.name, email: data.email, message: data.message
        });
      }

      setIsSuccess(true);
      toast.success('Booking confirmed! ✨ We\'ll reach out shortly.', { duration: 5000 });
      reset();
      setTimeout(() => setIsSuccess(false), 4000);
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: <MapPin className="w-5 h-5" />, title: 'Visit Us', detail: '123 Luxury Avenue, Beverly Hills, CA 90210' },
    { icon: <Phone className="w-5 h-5" />, title: 'Call Us', detail: '+1 (555) 123-4567' },
    { icon: <Mail className="w-5 h-5" />, title: 'Email Us', detail: 'hello@touchofjoy.com' },
    { icon: <Clock className="w-5 h-5" />, title: 'Hours', detail: 'Mon-Sat: 9AM-8PM | Sun: 10AM-6PM' },
  ];

  return (
    <div className="pb-24 relative overflow-hidden">
      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-pink-200/20 rounded-full blur-3xl" />

      {/* Header */}
      <div className="pt-28 pb-16 text-center relative" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-badge mb-6 inline-flex">
            <Heart className="w-3.5 h-3.5" /> Get In Touch
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-6xl font-bold mb-4">
            Book Your <span className="gradient-text italic">Experience</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-light)' }}>
            Ready for a transformation? Schedule your appointment or reach out with any questions.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid lg:grid-cols-5 gap-12">

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3 glass-card p-8 md:p-10 relative overflow-hidden"
          >
            {/* Success overlay */}
            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-white/95 dark:bg-[#1a1015]/95 z-20 flex flex-col items-center justify-center rounded-[1.25rem]"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center mb-6 shadow-xl">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Booking Confirmed! 🎉</h3>
                <p style={{ color: 'var(--text-light)' }}>We'll contact you shortly to confirm your appointment.</p>
              </motion.div>
            )}

            <h3 className="text-2xl font-bold mb-2">Reservation Form</h3>
            <p className="text-sm mb-8" style={{ color: 'var(--text-light)' }}>Fill in your details and we'll get back to you within 24 hours.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-light)' }}>Full Name</label>
                  <input {...register("name")} className="form-input" placeholder="Jane Doe" />
                  {errors.name && <p className="text-pink-500 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-light)' }}>Email</label>
                  <input {...register("email")} type="email" className="form-input" placeholder="jane@example.com" />
                  {errors.email && <p className="text-pink-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-light)' }}>Phone</label>
                  <input {...register("phone")} className="form-input" placeholder="+1 (555) 000-0000" />
                  {errors.phone && <p className="text-pink-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-light)' }}>Service</label>
                  <select {...register("service")} className="form-input">
                    <option value="">Choose a service...</option>
                    <option value="Hair Styling">Hair Styling</option>
                    <option value="Bridal Makeup">Bridal Makeup</option>
                    <option value="Skincare">Skincare & Facial</option>
                    <option value="Spa Package">Luxury Spa Package</option>
                    <option value="Nail Art">Nail Art & Care</option>
                  </select>
                  {errors.service && <p className="text-pink-500 text-xs mt-1">{errors.service.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-light)' }}>Date</label>
                  <input {...register("date")} type="date" className="form-input" />
                  {errors.date && <p className="text-pink-500 text-xs mt-1">{errors.date.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-light)' }}>Time</label>
                  <input {...register("time")} type="time" className="form-input" />
                  {errors.time && <p className="text-pink-500 text-xs mt-1">{errors.time.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-light)' }}>Notes (Optional)</label>
                <textarea {...register("message")} rows={3} className="form-input resize-none" placeholder="Any special requests or allergies..." />
              </div>

              <button type="submit" disabled={isSubmitting} className="btn-primary w-full !py-4">
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Heart className="w-4 h-4" /> Confirm Booking</>}
              </button>
            </form>
          </motion.div>

          {/* Contact Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="glass-card p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-white shrink-0 shadow-md">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                  <p className="text-sm" style={{ color: 'var(--text-light)' }}>{item.detail}</p>
                </div>
              </motion.div>
            ))}

            {/* Map */}
            <div className="glass-card p-2 overflow-hidden h-[250px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3304.475459344407!2d-118.40391218491864!3d34.082902380597394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fd081ed1!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1625608832043!5m2!1sen!2sus"
                width="100%" height="100%"
                style={{ border: 0, borderRadius: '0.75rem' }}
                allowFullScreen="" loading="lazy"
                title="Location"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
