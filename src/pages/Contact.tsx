import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Contact: React.FC = () => {
  const { addToast } = useCart();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      addToast('Please fill in all form fields.', 'error');
      return;
    }
    
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      addToast('Message sent! We will squeeze back soon.', 'success');
      setForm({ name: '', email: '', message: '' });
      
      // Reset form success screen after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Editorial Header */}
      <div className="text-center max-w-xl mx-auto mb-16">
        <span className="text-amber-500 text-xs font-black uppercase tracking-widest">Connect</span>
        <h1 className="font-display font-black text-4xl sm:text-5xl text-dark-text dark:text-white mt-2 mb-4">
          Say Hello!
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          Have a question about shipping, want to stock our lemonades in your shop, or just want to tell us how much you loved the Mango mix? Drop us a note!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Column: Form Panel */}
        <div className="lg:col-span-7 bg-white/40 dark:bg-zinc-900/40 p-8 md:p-10 rounded-[35px] border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-md flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="contact-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6 text-left"
              >
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Jane Doe"
                    className="w-full px-5 py-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 dark:bg-zinc-950 text-dark-text dark:text-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="jane@example.com"
                    className="w-full px-5 py-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 dark:bg-zinc-950 text-dark-text dark:text-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Squeeze in your thoughts..."
                    className="w-full px-5 py-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 dark:bg-zinc-950 text-dark-text dark:text-white transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4.5 bg-primary hover:bg-yellow-400 disabled:bg-zinc-200 disabled:text-zinc-400 text-zinc-950 font-black rounded-2xl shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  {isSubmitting ? (
                    <>Sending...</>
                  ) : (
                    <>
                      Send Message <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 flex flex-col items-center justify-center text-center gap-4 h-full"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/20 flex items-center justify-center text-emerald-500 mb-2">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-display font-black text-2xl text-dark-text dark:text-white">Message Sent!</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-xs leading-relaxed">
                  Thank you for reaching out! A member of the YoursLemony team will get back to you shortly.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Address and Styled Location Map Box */}
        <div className="lg:col-span-5 flex flex-col gap-8 justify-between">
          {/* Info Details card */}
          <div className="glassmorphism-card p-8 rounded-[35px] flex flex-col gap-6 text-left">
            <h3 className="font-display font-black text-xl text-dark-text dark:text-white mb-2">
              Locate the Freshness
            </h3>

            <div className="flex gap-4 items-start text-sm">
              <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-dark-text dark:text-zinc-200">The Lemon Grove HQ</h4>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">
                  123 Citrus Heights Avenue, Suite 100<br />
                  Los Angeles, CA 90025
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start text-sm">
              <Clock className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-dark-text dark:text-zinc-200">Squeezing Hours</h4>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">
                  Monday – Friday: 8:00 AM – 5:00 PM PST<br />
                  Saturday – Sunday: Closed (Fruit Harvesting)
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start text-sm">
              <Phone className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-dark-text dark:text-zinc-200">Give us a ring</h4>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">
                  +1 (800) LEM-SQUEEZE
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start text-sm">
              <Mail className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-dark-text dark:text-zinc-200">Electronic Mail</h4>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">
                  hello@yourslemony.com
                </p>
              </div>
            </div>
          </div>

          {/* Map mock box (CSS vector map rendering) */}
          <div className="glassmorphism-card rounded-[35px] overflow-hidden aspect-square flex-1 min-h-[250px] relative border border-zinc-200 dark:border-zinc-800 shadow-md">
            {/* Background styled grid lines (acting as roads) */}
            <div className="absolute inset-0 bg-yellow-400/5 dark:bg-zinc-950 opacity-90 grid grid-cols-4 grid-rows-4 p-4 z-0 pointer-events-none">
              <div className="border-r border-b border-zinc-200/40 dark:border-zinc-800/40" />
              <div className="border-r border-b border-zinc-200/40 dark:border-zinc-800/40" />
              <div className="border-r border-b border-zinc-200/40 dark:border-zinc-800/40" />
              <div className="border-b border-zinc-200/40 dark:border-zinc-800/40" />
              <div className="border-r border-b border-zinc-200/40 dark:border-zinc-800/40" />
              <div className="border-r border-b border-zinc-200/40 dark:border-zinc-800/40" />
              <div className="border-r border-b border-zinc-200/40 dark:border-zinc-800/40" />
              <div className="border-b border-zinc-200/40 dark:border-zinc-800/40" />
              <div className="border-r border-b border-zinc-200/40 dark:border-zinc-800/40" />
              <div className="border-r border-b border-zinc-200/40 dark:border-zinc-800/40" />
              <div className="border-r border-b border-zinc-200/40 dark:border-zinc-800/40" />
              <div className="border-b border-zinc-200/40 dark:border-zinc-800/40" />
            </div>

            {/* A green vector park mockup */}
            <div className="absolute top-[20%] left-[10%] w-[45%] h-[35%] bg-emerald-500/10 dark:bg-emerald-500/5 rounded-2xl border border-emerald-500/20 flex items-center justify-center z-10 text-[9px] font-bold text-emerald-600/80">
              Citrus Park
            </div>

            {/* A river vector mockup */}
            <div className="absolute bottom-[20%] left-0 right-0 h-8 bg-sky-500/10 dark:bg-sky-500/5 border-y border-sky-500/20 rotate-[-5deg] z-10" />

            {/* Pin location point */}
            <div className="absolute top-[48%] left-[65%] z-20 flex flex-col items-center">
              {/* Pulse effect rings */}
              <div className="absolute w-10 h-10 bg-primary/30 rounded-full animate-ping pointer-events-none" />
              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-zinc-950 border-2 border-white dark:border-zinc-950 shadow-md">
                🍋
              </div>
              <span className="mt-1 px-2.5 py-1 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-[9px] font-black uppercase tracking-wider rounded-lg shadow-sm border border-white/20">
                HQ Grove
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
