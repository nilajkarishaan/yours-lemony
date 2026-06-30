import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Send } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

export const Footer: React.FC = () => {
  const { addToast } = useCart();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    addToast('Welcome to the Squeeze! Check your inbox for 10% off.', 'success');
    setEmail('');
  };

  const footerLinks = [
    {
      title: 'Shop',
      links: [
        { name: 'Classic Lemonade', path: '/shop' },
        { name: 'Fruity Flavors', path: '/shop' },
        { name: 'Sparkling Lineup', path: '/shop' },
        { name: 'Mix Your Own', path: '/customizer' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'Our Story', path: '/about' },
        { name: 'Sustainable Farming', path: '/about' },
        { name: 'Careers', path: '/about' },
        { name: 'Press Room', path: '/about' },
      ],
    },
    {
      title: 'Support',
      links: [
        { name: 'Track Order', path: '/contact' },
        { name: 'Shipping & Returns', path: '/contact' },
        { name: 'FAQs', path: '/contact' },
        { name: 'Contact Us', path: '/contact' },
      ],
    },
  ];

  return (
    <footer className="relative border-t border-zinc-200 dark:border-zinc-800 bg-cream/50 dark:bg-zinc-950/50 mt-20 pt-16 pb-8 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 dark:bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b border-zinc-200 dark:border-zinc-800">
          
          {/* Logo & Newsletter Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link to="/" className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center overflow-hidden border border-amber-400">
                  <img src="/images/logo.jpg" alt="YoursLemony Logo" className="w-full h-full object-cover scale-110" />
                </div>
                <span className="font-display font-black text-xl tracking-tight text-dark-text dark:text-white">
                  Yours<span className="text-amber-500">Lemony</span>
                </span>
              </Link>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-sm mb-6 leading-relaxed">
                Handcrafting premium, organic lemonade for sunny minds and happy hearts. 100% natural, freshly squeezed, and delivered to your doorstep.
              </p>
            </div>

            {/* Newsletter form */}
            <form onSubmit={handleSubscribe} className="relative max-w-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-dark-text dark:text-white mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Join the lemon squeeze
              </h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-full border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 dark:bg-zinc-900 transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 bg-zinc-900 dark:bg-primary text-white dark:text-zinc-900 hover:scale-105 active:scale-95 transition-all rounded-full flex items-center justify-center cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {footerLinks.map((section) => (
              <div key={section.title}>
                <h3 className="text-xs font-black uppercase tracking-widest text-dark-text dark:text-white mb-4">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Social & Legal Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            © 2026 YoursLemony Co. All rights squeezed. Handmade with natural lemons.
          </p>

          <div className="flex items-center gap-4">
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-amber-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500 dark:text-zinc-400 hover:text-amber-500 dark:hover:text-amber-400"
              aria-label="Instagram Link"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </motion.a>
            <motion.a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-amber-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500 dark:text-zinc-400 hover:text-amber-500 dark:hover:text-amber-400"
              aria-label="Twitter Link"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </motion.a>
            <motion.a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-amber-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500 dark:text-zinc-400 hover:text-amber-500 dark:hover:text-amber-400"
              aria-label="Facebook Link"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
};
