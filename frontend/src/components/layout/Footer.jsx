import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Phone, Mail, Heart } from 'lucide-react';

const Instagram = ({className}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;
const Facebook = ({className}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
const Twitter = ({className}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>;

const Footer = () => {
  return (
    <footer className="relative overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
      {/* Top decorative border */}
      <div className="h-1 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-xl font-bold tracking-tight gradient-text leading-tight">
                  Touch Of Joy
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-pink-400 font-medium -mt-0.5">
                  Beauty Studio
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mt-4" style={{ color: 'var(--text-light)' }}>
              Experience the ultimate luxury in beauty and wellness. Our expert team is dedicated to bringing out your natural radiance.
            </p>
            <div className="flex gap-3 pt-2">
              {[
                { icon: <Instagram className="w-4 h-4" />, label: 'Instagram' },
                { icon: <Facebook className="w-4 h-4" />, label: 'Facebook' },
                { icon: <Twitter className="w-4 h-4" />, label: 'Twitter' },
              ].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white dark:bg-white/10 flex items-center justify-center text-pink-400 hover:bg-gradient-to-br hover:from-pink-400 hover:to-purple-400 hover:text-white shadow-sm hover:shadow-md transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-base mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'Services', path: '/services' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Testimonials', path: '/testimonials' },
                { name: 'Contact', path: '/contact' },
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.path} className="text-sm hover:text-pink-500 transition-colors flex items-center gap-2 group" style={{ color: 'var(--text-light)' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-300 group-hover:bg-pink-500 transition-colors" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-base mb-5">Our Services</h3>
            <ul className="space-y-3">
              {['Hair Styling', 'Bridal Makeup', 'Skincare & Facials', 'Spa & Relaxation', 'Nail Art', 'AI Beauty Advisor'].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-sm hover:text-pink-500 transition-colors flex items-center gap-2 group" style={{ color: 'var(--text-light)' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-300 group-hover:bg-pink-500 transition-colors" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-base mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm" style={{ color: 'var(--text-light)' }}>
                <div className="w-8 h-8 rounded-lg bg-pink-100 dark:bg-pink-900/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-pink-500" />
                </div>
                <span>123 Luxury Avenue,<br/>Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-light)' }}>
                <div className="w-8 h-8 rounded-lg bg-pink-100 dark:bg-pink-900/20 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-pink-500" />
                </div>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-light)' }}>
                <div className="w-8 h-8 rounded-lg bg-pink-100 dark:bg-pink-900/20 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-pink-500" />
                </div>
                <span>hello@touchofjoy.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderColor: 'var(--border-color)' }}>
          <p className="text-sm flex items-center gap-1.5" style={{ color: 'var(--text-light)' }}>
            &copy; {new Date().getFullYear()} Touch Of Joy. Made with <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" /> in Beverly Hills.
          </p>
          <div className="flex gap-6 text-sm" style={{ color: 'var(--text-light)' }}>
            <a href="#" className="hover:text-pink-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-pink-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
