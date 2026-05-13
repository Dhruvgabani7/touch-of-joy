import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Send, Bot, User, Loader2, Heart } from 'lucide-react';

const AiBeautyAdvisor = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hey gorgeous! 💕 I'm your AI Beauty Advisor. Tell me about your skin type, hair type, and any beauty concerns — I'll give you personalized luxury recommendations!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef(null);
  const isInitialMount = useRef(true);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), type: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const lowerInput = userMessage.text.toLowerCase();
      let responseText = "Based on your beauty profile, I recommend our Signature Glow Facial paired with a hydrating serum — it'll give you that gorgeous lit-from-within look! 🌟";
      
      if (lowerInput.includes('hair') && (lowerInput.includes('frizz') || lowerInput.includes('dry'))) {
        responseText = "For frizzy or dry hair, our Keratin Smoothing Treatment is a game-changer! 💇‍♀️ We'll also apply a deep conditioning mask to restore silky softness.";
      } else if (lowerInput.includes('acne') || lowerInput.includes('oily')) {
        responseText = "For acne-prone or oily skin, I recommend our Purifying Facial with salicylic acid peel. We'll follow up with a lightweight, non-comedogenic moisturizer to keep you glowing without the shine! ✨";
      } else if (lowerInput.includes('dry') && lowerInput.includes('skin')) {
        responseText = "Dry skin needs love! 💖 Our Ultra-Hydrating Hyaluronic Facial will drench your skin in moisture. I'd also suggest our rich ceramide cream treatment for lasting hydration.";
      } else if (lowerInput.includes('wedding') || lowerInput.includes('bridal')) {
        responseText = "Congratulations, bride-to-be! 💍✨ Our Bridal Glow Package includes a pre-wedding facial series, hair trial, and day-of glam. You'll look absolutely stunning!";
      } else if (lowerInput.includes('nail')) {
        responseText = "For beautiful nails, try our Luxury Gel Manicure! 💅 We offer over 200 shades plus custom nail art designs. Add a relaxing hand massage to complete the pampering.";
      }

      setMessages((prev) => [...prev, { id: Date.now() + 1, type: 'bot', text: responseText }]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <section className="py-28 relative overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
      {/* Decorative blobs */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-pink-200/30 dark:bg-pink-900/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-60 h-60 bg-purple-200/30 dark:bg-purple-900/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-badge mb-6 inline-flex"
          >
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Your Virtual <span className="gradient-text italic">Beauty Advisor</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg max-w-2xl mx-auto"
            style={{ color: 'var(--text-light)' }}
          >
            Not sure what you need? Chat with our AI for personalized recommendations based on your unique beauty profile.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card overflow-hidden animate-glow"
        >
          {/* Chat Header */}
          <div className="px-6 py-4 bg-gradient-to-r from-pink-500 to-purple-500 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">AI Beauty Advisor</h4>
              <span className="text-white/70 text-xs flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                Online — Ready to help
              </span>
            </div>
          </div>

          {/* Chat Window */}
          <div ref={chatContainerRef} className="h-[380px] overflow-y-auto p-6 space-y-5 scroll-smooth">
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-end gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    msg.type === 'bot'
                      ? 'bg-gradient-to-br from-pink-400 to-purple-400 text-white'
                      : 'bg-pink-100 dark:bg-pink-900/30 text-pink-500'
                  }`}>
                    {msg.type === 'bot' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  <div className={`px-4 py-3 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
                    msg.type === 'bot'
                      ? 'bg-white dark:bg-[#2a1a25] shadow-sm border border-pink-100 dark:border-pink-900/30 rounded-bl-sm'
                      : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-br-sm shadow-md'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-end gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white dark:bg-[#2a1a25] px-5 py-3 rounded-2xl rounded-bl-sm border border-pink-100 dark:border-pink-900/30 flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce [animation-delay:300ms]" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
            <form onSubmit={handleSubmit} className="relative flex items-center gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="E.g., I have oily skin and frizzy hair..."
                className="form-input !rounded-full !pr-14"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="absolute right-2 w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white flex items-center justify-center hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AiBeautyAdvisor;
