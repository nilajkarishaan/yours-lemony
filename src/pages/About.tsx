import React from 'react';
import { Heart, Sprout, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const values = [
    {
      id: 1,
      title: 'Freshly Pressed Orchard Fruit',
      desc: 'We partner directly with family farms in southern Italy and California. No concentrated syrups, no artificial juices—only raw, cold-pressed citrus juice bottled fresh.',
      icon: <Sprout className="w-6 h-6 text-emerald-500" />,
    },
    {
      id: 2,
      title: 'Honest, Clean Sweeteners',
      desc: 'Traditional lemonades pack up to 40g of artificial corn syrup. We sweeten subtly with organic raw cane sugar and organic honey. Delicious taste, zero chemical crashes.',
      icon: <Sun className="w-6 h-6 text-amber-500" />,
    },
    {
      id: 3,
      title: 'Packaged with Purpose',
      desc: 'We bottle exclusively in frosted glass containers with minimalist white labels. Our shipping boxes are 100% biodegradable and recyclable. Refreshing you, respecting earth.',
      icon: <Heart className="w-6 h-6 text-rose-500" />,
    },
  ];

  const timelineSteps = [
    { year: '2024', title: 'The Squeeze Begins', desc: 'Squeezing our first lemons in a tiny backyard garage in Sunnyvale, delivering fresh crates to local farmers markets.' },
    { year: '2025', title: 'Frosting the Glass', desc: 'Designed our signature Frosted Glass bottle line. Introduced strawberry, mint, and mango recipes to high rave reviews.' },
    { year: '2026', title: 'Going Nationwide', desc: 'Launched YoursLemony.com online customizer, allowing users to craft their own packs and ship cold-insulated boxes nationwide.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-20">
        <span className="text-amber-500 text-xs font-black uppercase tracking-widest">Our Story</span>
        <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-dark-text dark:text-white mt-3 mb-6 leading-tight">
          Made for Sunshine.
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
          At YoursLemony, we believe in restoring the simple joy of drinking a cold glass of lemonade. No chemical additives, no processed syrups—just honest, fresh, organic ingredients.
        </p>
      </div>

      {/* Main Story Blocks (Alternating Layout) */}
      <div className="flex flex-col gap-24 mb-28">
        
        {/* Block 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 text-left">
            <span className="text-amber-500 text-xs font-black uppercase tracking-widest">The Squeeze</span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-dark-text dark:text-white mt-2 mb-4">
              Cold-Pressed for Pure Flavor
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-4">
              Typical mass-produced juice brands boil their fruit juice to extend shelf-life. This process destroys natural enzymes, vitamins, and the crisp taste of fresh citrus.
            </p>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
              We do things differently. We press our organic lemons cold, filter them minimally, and seal them instantly in frosted glass. This lock-in preserves the bright, refreshing summer punch in every single drop.
            </p>
          </div>
          <div className="lg:col-span-6 bg-yellow-400/5 dark:bg-yellow-400/10 rounded-[30px] p-6 border border-zinc-200/50 dark:border-zinc-800/50 aspect-video flex items-center justify-center">
            <div className="text-center">
              <span className="text-5xl">🍋</span>
              <h4 className="font-display font-black text-dark-text dark:text-white mt-4 text-base">Sicily Lemon Orchards</h4>
              <p className="text-[11px] text-zinc-400">Where our lemons absorb 300+ days of annual sunshine</p>
            </div>
          </div>
        </div>

        {/* Block 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 lg:order-2 text-left">
            <span className="text-amber-500 text-xs font-black uppercase tracking-widest">Minimalist Design</span>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-dark-text dark:text-white mt-2 mb-4">
              A Bottle That Feels Premium
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-4">
              Our frosted glass bottle is designed with Apple-inspired minimalism. It feels solid in your hand, sits beautifully on a desk, and looks stunning filled with our colorful juice blends.
            </p>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
              We designed our label to be simple, clean, and typographic. The frosted coating allows light to filter through, revealing the natural pink, green, orange, or yellow colors of our fresh recipe blends.
            </p>
          </div>
          <div className="lg:col-span-6 lg:order-1 bg-yellow-400/5 dark:bg-yellow-400/10 rounded-[30px] p-6 border border-zinc-200/50 dark:border-zinc-800/50 aspect-video flex items-center justify-center">
            <div className="text-center">
              <span className="text-5xl">🍼</span>
              <h4 className="font-display font-black text-dark-text dark:text-white mt-4 text-base">Sleek Frosted Glass</h4>
              <p className="text-[11px] text-zinc-400">Plastic-free, infinitely recyclable premium glass bottles</p>
            </div>
          </div>
        </div>
      </div>

      {/* Values Grid Section */}
      <section className="py-20 border-y border-zinc-200/50 dark:border-zinc-800/50 mb-28">
        <div className="text-center max-w-xl mx-auto mb-16">
          <h2 className="font-display font-black text-3xl text-dark-text dark:text-white">Our Core Commitments</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v) => (
            <div key={v.id} className="text-left flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/60 dark:bg-zinc-900/60 border border-zinc-200/50 dark:border-zinc-700/50 flex items-center justify-center shadow-xs">
                {v.icon}
              </div>
              <h3 className="font-display font-black text-lg text-dark-text dark:text-white mt-2">
                {v.title}
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="max-w-3xl mx-auto text-left">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-xs font-black uppercase tracking-widest">History</span>
          <h2 className="font-display font-black text-3xl text-dark-text dark:text-white mt-1">Our Journey</h2>
        </div>

        <div className="relative border-l border-zinc-200 dark:border-zinc-800 pl-8 ml-4 flex flex-col gap-12">
          {timelineSteps.map((step, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={step.year}
              className="relative"
            >
              {/* timeline point dot */}
              <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-primary border-4 border-cream dark:border-zinc-950 flex items-center justify-center text-[8px] font-black text-zinc-950 shadow-sm" />
              
              <span className="text-sm font-black text-amber-500">{step.year}</span>
              <h4 className="font-display font-black text-lg text-dark-text dark:text-white mb-2">{step.title}</h4>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
