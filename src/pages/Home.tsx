import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Flame, RefreshCw, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { QuickView } from '../components/QuickView';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { products } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  // Take first 3 products as featured
  const featuredProducts = products.slice(0, 3);

  const stats = [
    { id: 1, title: '100% Organic', desc: 'Sourced from certified organic orchards in sunny Sicily.', icon: <ShieldCheck className="w-6 h-6 text-emerald-500" /> },
    { id: 2, title: 'Zero Refined Sugars', desc: 'Sweetened gently with raw cane sugar and organic honey.', icon: <Flame className="w-6 h-6 text-amber-500" /> },
    { id: 3, title: 'Freshly Pressed', desc: 'Cold-pressed and bottled weekly for maximum vitamins.', icon: <RefreshCw className="w-6 h-6 text-sky-500" /> },
  ];

  const testimonials = [
    { id: 1, name: 'Jessica Miller', role: 'Fitness Coach', text: '“YoursLemony has completely ruined other lemonades for me. The Strawberry flavor tastes like actual strawberries, not chemicals!”', rating: 5 },
    { id: 2, name: 'David Carter', role: 'Designer', text: '“The branding is what caught my eye, but the taste is what kept me. Extremely clean flavor. Sparkling Lemonade is a masterpiece.”', rating: 5 },
    { id: 3, name: 'Elena Rostova', role: 'Nutritionist', text: '“Finally, a lemonade that doesn’t load you up with 40g of artificial corn syrup. Handcrafted, organic ingredients only. Love it!”', rating: 5 },
  ];

  return (
    <div className="relative w-full">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-8 overflow-hidden px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full relative z-10">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full glassmorphism text-xs font-bold text-amber-600 dark:text-amber-400 mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" /> 100% Raw & Handcrafted
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-black text-5xl sm:text-6xl md:text-7xl leading-[1.05] text-dark-text dark:text-white mb-6"
            >
              Freshly Squeezed <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500">
                Happiness.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-zinc-500 dark:text-zinc-400 text-base md:text-lg max-w-xl mb-10 leading-relaxed"
            >
              Meet YoursLemony—handcrafted frosted glass bottles of cold-pressed organic lemonade. Bright summer flavor, organic ingredients, and zero artificial junk. Squeezed to make you smile.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => navigate('/shop')}
                className="px-8 py-4.5 bg-primary hover:bg-yellow-400 text-zinc-950 font-black tracking-wide rounded-full flex items-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                Shop the Squeeze <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/customizer')}
                className="px-8 py-4.5 glassmorphism text-dark-text dark:text-white hover:bg-black/5 dark:hover:bg-white/5 font-black tracking-wide rounded-full transition-all cursor-pointer border border-dark-text/15 dark:border-white/15"
              >
                Mix Your Own
              </button>
            </motion.div>
          </div>

          {/* Right Product Image (floating/parallax) */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Soft background shape */}
            <div className="absolute w-[350px] h-[350px] bg-primary/20 dark:bg-primary/10 rounded-full blur-3xl z-0" />

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: -5 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 0.2 }}
              className="relative z-10 w-full max-w-[280px] md:max-w-[320px] aspect-[3/4] cursor-pointer"
              onClick={() => navigate('/shop')}
              whileHover={{ rotate: 0, scale: 1.05 }}
            >
              <img
                src="/images/classic.jpg"
                alt="YoursLemony Classic Lemonade Bottle"
                className="w-full h-full object-contain drop-shadow-2xl mix-blend-multiply dark:mix-blend-normal"
              />
              
              {/* Premium Floating label badge */}
              <div className="absolute bottom-6 -right-6 glassmorphism p-4 rounded-2xl flex flex-col shadow-xl z-20 border border-white/20">
                <span className="text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-bold">Classic</span>
                <span className="font-display font-black text-dark-text dark:text-white text-sm">Sicilian Lemon</span>
                <span className="text-xs text-amber-500 font-black mt-1">$4.99</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. STATS/VALUE PROP SECTION */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-dark-text dark:text-white mb-4">
            Why Choose YoursLemony?
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
            We believe in honest craft. No high-fructose corn syrup, no artificial coloring, and absolutely no compromises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glassmorphism-card p-8 rounded-3xl relative hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-cream dark:bg-zinc-800 flex items-center justify-center mb-6 shadow-sm border border-zinc-200/50 dark:border-zinc-700/50">
                {stat.icon}
              </div>
              <h3 className="font-display font-black text-xl text-dark-text dark:text-white mb-3">
                {stat.title}
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="py-24 bg-white/30 dark:bg-zinc-900/10 border-y border-zinc-200/50 dark:border-zinc-800/50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 gap-4">
            <div>
              <span className="text-amber-500 text-xs font-black uppercase tracking-widest">Fresh Lineup</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-dark-text dark:text-white mt-1">
                Squeezed to Perfection
              </h2>
            </div>
            <button
              onClick={() => navigate('/shop')}
              className="px-5 py-2.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold text-xs rounded-full hover:scale-105 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              View All Flavors <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onQuickView={(prod) => setSelectedProduct(prod)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. CUSTOMIZER PROMO */}
      <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="glassmorphism-card rounded-[40px] p-8 md:p-16 relative flex flex-col md:flex-row items-center gap-12">
          {/* Animated decorative shapes */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-yellow-300/10 rounded-full blur-[80px] pointer-events-none" />

          {/* Left Text */}
          <div className="flex-1 text-left relative z-10">
            <span className="text-amber-500 text-xs font-black uppercase tracking-widest">Flavor Lab</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl leading-tight text-dark-text dark:text-white mt-2 mb-4">
              Build Your Own Custom Lemonade
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-base leading-relaxed mb-8 max-w-md">
              Control the sweetness, adjust the ice, select sparkling or still, and blend in up to 3 custom fruits! Experience a live 3D bottle preview and get it delivered in a custom label box.
            </p>
            <button
              onClick={() => navigate('/customizer')}
              className="px-6 py-4.5 bg-zinc-900 dark:bg-primary text-white dark:text-zinc-900 font-black text-sm rounded-full hover:scale-105 active:scale-95 transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              Start Mixing <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Preview Graphic */}
          <div className="w-full max-w-[280px] md:max-w-[340px] aspect-[4/5] relative z-10 flex items-center justify-center bg-yellow-400/5 dark:bg-yellow-400/10 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50 p-6">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full relative"
            >
              <img
                src="/images/strawberry.jpg"
                alt="Custom Strawberry Mix Preview"
                className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-dashed border-amber-400/40 rounded-full animate-[spin_40s_linear_infinite] pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-amber-500 text-xs font-black uppercase tracking-widest">Reviews</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-dark-text dark:text-white mt-1">
            Loved by Squeezers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glassmorphism-card p-8 rounded-3xl flex flex-col justify-between"
            >
              <div>
                {/* Rating stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: test.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-dark-text dark:text-zinc-200 text-sm leading-relaxed italic">
                  {test.text}
                </p>
              </div>

              <div className="border-t border-zinc-200/50 dark:border-zinc-800/50 pt-5 mt-6 flex items-center justify-between">
                <div>
                  <h4 className="font-display font-black text-sm text-dark-text dark:text-white">
                    {test.name}
                  </h4>
                  <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                    {test.role}
                  </span>
                </div>
                <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-amber-500">
                  <Star className="w-4 h-4 fill-amber-500" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick View Modal Overlay */}
      {selectedProduct && (
        <QuickView
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};
