import React, { useState } from 'react';
import { ShoppingBag, Check, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { CustomOptions } from '../context/CartContext';
import { motion } from 'framer-motion';

export const Customizer: React.FC = () => {
  const { addToCart } = useCart();
  const [name, setName] = useState('My Custom Pack');
  const [sweetness, setSweetness] = useState<number>(50); // 0, 25, 50, 75, 100
  const [ice, setIce] = useState<number>(50); // 0, 25, 50, 75, 100
  const [sparkling, setSparkling] = useState<boolean>(false);
  const [selectedFruits, setSelectedFruits] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const fruitOptions = [
    { id: 'strawberry', name: 'Strawberry', color: '#FF758F' },
    { id: 'mango', name: 'Mango', color: '#FF9F43' },
    { id: 'blueberry', name: 'Blueberry', color: '#3A86FF' },
    { id: 'mint', name: 'Fresh Mint', color: '#4ECA87' },
    { id: 'peach', name: 'Sweet Peach', color: '#FFAA91' },
    { id: 'ginger', name: 'Spicy Ginger', color: '#E4C19A' }
  ];

  const handleFruitToggle = (fruitId: string) => {
    setSelectedFruits(prev => {
      if (prev.includes(fruitId)) {
        return prev.filter(f => f !== fruitId);
      }
      if (prev.length >= 3) {
        return prev; // Max 3 flavors
      }
      return [...prev, fruitId];
    });
  };

  // Base price is $5.49, each fruit adds $0.50, sparkling adds $0.50
  const basePrice = 5.49;
  const fruitPrice = selectedFruits.length * 0.50;
  const sparklingPrice = sparkling ? 0.50 : 0.00;
  const singlePrice = basePrice + fruitPrice + sparklingPrice;
  const totalPrice = singlePrice * quantity;

  // Calculate dynamic liquid color based on selected fruits
  const getLiquidStyle = () => {
    // Basic yellow lemonade
    let baseColor = 'rgba(255, 213, 74, 0.9)'; // Classic yellow
    
    if (selectedFruits.length === 0) {
      return { background: `linear-gradient(to top, rgba(255, 193, 7, 0.95), ${baseColor})` };
    }

    // Blend fruit colors
    const activeFruitDetails = fruitOptions.filter(f => selectedFruits.includes(f.id));
    if (activeFruitDetails.length === 1) {
      const color = activeFruitDetails[0].color;
      return { background: `linear-gradient(to top, ${color} 20%, ${baseColor})` };
    } else if (activeFruitDetails.length === 2) {
      const col1 = activeFruitDetails[0].color;
      const col2 = activeFruitDetails[1].color;
      return { background: `linear-gradient(to top, ${col1} 15%, ${col2} 60%, ${baseColor})` };
    } else {
      const col1 = activeFruitDetails[0].color;
      const col2 = activeFruitDetails[1].color;
      const col3 = activeFruitDetails[2].color;
      return { background: `linear-gradient(to top, ${col1} 10%, ${col2} 40%, ${col3} 75%, ${baseColor})` };
    }
  };

  const handleAddMixToCart = () => {
    setIsAdding(true);
    const customId = `custom-${Date.now()}`;
    const desc = `${selectedFruits.length > 0 ? selectedFruits.map(f => f.charAt(0).toUpperCase() + f.slice(1)).join('-') + ' ' : ''}Lemonade`;

    const options: CustomOptions = {
      sweetness,
      ice,
      sparkling,
      flavors: selectedFruits.map(f => fruitOptions.find(o => o.id === f)?.name || f)
    };

    addToCart({
      id: customId,
      productId: 'custom',
      name: name.trim() ? name : 'Custom Mix',
      price: singlePrice,
      image: '/images/classic.jpg', // uses classic bottle as visual base
      flavor: desc,
      isCustom: true,
      customOptions: options
    }, quantity);

    setTimeout(() => {
      setIsAdding(false);
      // Reset defaults
      setName('My Custom Pack');
      setSelectedFruits([]);
      setSweetness(50);
      setIce(50);
      setSparkling(false);
      setQuantity(1);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto mb-16">
        <span className="text-amber-500 text-xs font-black uppercase tracking-widest">YoursLemony Lab</span>
        <h1 className="font-display font-black text-4xl sm:text-5xl text-dark-text dark:text-white mt-2 mb-4">
          Mix Your Own Sunshine
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          Unleash your creativity! Fine-tune sweetness, carbonation, ice chill, and blend up to three fresh organic fruits.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Col: Live Bottle Preview (CSS constructed) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-yellow-400/5 dark:bg-yellow-400/10 rounded-[40px] border border-zinc-200/50 dark:border-zinc-800/50 p-12 min-h-[500px]">
          <div className="relative w-52 h-[380px] flex justify-center">
            {/* Bottle cap */}
            <div className="absolute top-0 w-16 h-8 bg-zinc-400 dark:bg-zinc-600 rounded-t-lg z-20 border-b border-zinc-300 dark:border-zinc-500 shadow-sm" />
            {/* Bottle neck */}
            <div className="absolute top-8 w-14 h-12 bg-white/40 dark:bg-white/10 border-x border-zinc-300/40 dark:border-zinc-700/40 backdrop-blur-xs z-10" />

            {/* Main Bottle Body (Frosted glass appearance) */}
            <div className="absolute top-20 w-44 h-[280px] bg-white/20 dark:bg-white/5 border border-white/35 dark:border-zinc-700/50 rounded-[35px] shadow-lg backdrop-blur-xs overflow-hidden flex flex-col justify-end">
              
              {/* Bottle liquid height and color */}
              <div 
                className="w-full transition-all duration-700 ease-out relative"
                style={{ 
                  height: '85%',
                  ...getLiquidStyle()
                }}
              >
                {/* Condensation droplet particles */}
                <div className="absolute inset-0 opacity-40 mix-blend-overlay">
                  <div className="absolute w-1 h-3 bg-white rounded-full top-10 left-6 animate-[bounce_5s_infinite]" />
                  <div className="absolute w-1.5 h-1.5 bg-white rounded-full top-24 left-32" />
                  <div className="absolute w-1 h-4 bg-white rounded-full top-40 left-12 animate-[bounce_8s_infinite]" />
                  <div className="absolute w-1.5 h-1.5 bg-white rounded-full top-48 left-20" />
                  <div className="absolute w-1 h-2 bg-white rounded-full top-16 left-28 animate-[bounce_6s_infinite]" />
                </div>

                {/* Ice cubes floating inside bottle if ice is high */}
                {ice > 0 && (
                  <div className="absolute inset-0 flex flex-wrap justify-around items-start p-6 gap-4 pointer-events-none opacity-60">
                    <motion.div
                      animate={{ y: [0, -4, 0], rotate: [0, 5, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="w-7 h-7 bg-white/40 dark:bg-white/20 rounded-md border border-white/50 backdrop-blur-xs"
                    />
                    {ice >= 50 && (
                      <motion.div
                        animate={{ y: [0, -6, 0], rotate: [0, -8, 0] }}
                        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                        className="w-6 h-6 bg-white/40 dark:bg-white/20 rounded-md border border-white/50 backdrop-blur-xs mt-8"
                      />
                    )}
                  </div>
                )}

                {/* Sparkling bubble particles rising */}
                {sparkling && (
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full opacity-60"
                        style={{
                          left: `${Math.random() * 80 + 10}%`,
                          bottom: '-10px',
                        }}
                        animate={{
                          y: '-260px',
                          opacity: [0, 0.7, 0]
                        }}
                        transition={{
                          duration: Math.random() * 2 + 1.5,
                          repeat: Infinity,
                          delay: Math.random() * 2,
                          ease: 'easeOut'
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Minimal White Label overlay */}
              <div className="absolute top-28 left-4 right-4 bg-white/95 dark:bg-zinc-900/95 py-5 px-3 rounded-xl border border-zinc-200/50 dark:border-zinc-800/80 shadow-md text-center z-20 flex flex-col items-center">
                <span className="text-[7px] font-bold uppercase tracking-widest text-zinc-400">YoursLemony</span>
                <div className="w-6 h-0.5 bg-amber-400 my-1" />
                <span className="font-display font-black text-zinc-800 dark:text-zinc-100 text-xs truncate max-w-full leading-tight">
                  {name.trim() ? name.toUpperCase() : 'YOUR MIX'}
                </span>
                <span className="text-[7px] text-zinc-400 font-bold mt-1">
                  {sparkling ? 'Sparkling' : 'Still'} • Sweet {sweetness}%
                </span>
              </div>
            </div>
          </div>

          <p className="text-zinc-400 text-[10px] mt-4 flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-zinc-400" /> Liquid adjusts in real-time to your custom additions.
          </p>
        </div>

        {/* Right Col: Customizer Controls Panel */}
        <div className="lg:col-span-7 flex flex-col justify-between h-full bg-white/40 dark:bg-zinc-900/40 p-8 md:p-10 rounded-[40px] border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-md">
          <div className="flex flex-col gap-8">
            
            {/* 1. Custom Name input */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
                Name your creation
              </label>
              <input
                type="text"
                maxLength={20}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-5 py-3.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 dark:bg-zinc-950 text-dark-text dark:text-white font-bold transition-colors"
                placeholder="My custom pack..."
              />
            </div>

            {/* 2. Base Options (Still vs Sparkling) */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3">
                Carbonation Base
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setSparkling(false)}
                  className={`py-3.5 rounded-2xl font-bold text-sm transition-all border cursor-pointer ${
                    !sparkling
                      ? 'bg-zinc-900 dark:bg-primary text-white dark:text-zinc-950 border-zinc-900 dark:border-primary shadow-sm'
                      : 'bg-white/40 dark:bg-zinc-950/40 text-zinc-500 border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  Still Lemonade
                </button>
                <button
                  type="button"
                  onClick={() => setSparkling(true)}
                  className={`py-3.5 rounded-2xl font-bold text-sm transition-all border cursor-pointer ${
                    sparkling
                      ? 'bg-zinc-900 dark:bg-primary text-white dark:text-zinc-950 border-zinc-900 dark:border-primary shadow-sm'
                      : 'bg-white/40 dark:bg-zinc-950/40 text-zinc-500 border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  Sparkling (+$0.50)
                </button>
              </div>
            </div>

            {/* 3. Slider Settings (Sweetness & Ice) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Sweetness */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Sweetness
                  </label>
                  <span className="text-xs font-bold text-amber-500">{sweetness}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="25"
                  value={sweetness}
                  onChange={(e) => setSweetness(Number(e.target.value))}
                  className="w-full accent-amber-400 dark:accent-amber-400 bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 mt-1.5 font-bold">
                  <span>Tart</span>
                  <span>Medium</span>
                  <span>Sweet</span>
                </div>
              </div>

              {/* Ice Level */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Ice Chill
                  </label>
                  <span className="text-xs font-bold text-amber-500">{ice}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="25"
                  value={ice}
                  onChange={(e) => setIce(Number(e.target.value))}
                  className="w-full accent-amber-400 dark:accent-amber-400 bg-zinc-200 dark:bg-zinc-800 h-1.5 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 mt-1.5 font-bold">
                  <span>Room Temp</span>
                  <span>Chilled</span>
                  <span>Ice Packed</span>
                </div>
              </div>
            </div>

            {/* 4. Blend Fruit Add-ins (Max 3) */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Add Fresh Fruit Infusions (Max 3)
                </label>
                <span className="text-[10px] font-bold text-zinc-400">
                  {selectedFruits.length}/3 Selected • (+$0.50 each)
                </span>
              </div>
              
              <div className="flex flex-wrap gap-2.5">
                {fruitOptions.map((fruit) => {
                  const isChecked = selectedFruits.includes(fruit.id);
                  const isMax = selectedFruits.length >= 3;
                  return (
                    <button
                      key={fruit.id}
                      type="button"
                      disabled={!isChecked && isMax}
                      onClick={() => handleFruitToggle(fruit.id)}
                      className={`px-4.5 py-3 rounded-full font-bold text-xs flex items-center gap-1.5 border transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 border-zinc-900 dark:border-white scale-100 shadow-sm'
                          : 'bg-white/40 dark:bg-zinc-950/40 text-zinc-500 border-zinc-200 dark:border-zinc-800 hover:text-dark-text disabled:opacity-40 disabled:cursor-not-allowed'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full block"
                        style={{ backgroundColor: fruit.color }}
                      />
                      {fruit.name}
                      {isChecked && <Check className="w-3.5 h-3.5 ml-0.5" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Checkout/Add row */}
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6 mt-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div>
              <span className="text-xs text-zinc-400 uppercase font-black tracking-wider">Custom Price</span>
              <p className="font-display font-black text-2xl text-dark-text dark:text-white">
                ${totalPrice.toFixed(2)}
              </p>
            </div>

            <div className="flex gap-3 w-full sm:w-auto">
              {/* Quantity Select */}
              <div className="flex items-center gap-3 bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-full border border-zinc-200/30 dark:border-zinc-700/30">
                <button
                  type="button"
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="p-1 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-full"
                >
                  -
                </button>
                <span className="font-black text-sm text-dark-text dark:text-white w-5 text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="p-1 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-full"
                >
                  +
                </button>
              </div>

              {/* Add mix button */}
              <button
                onClick={handleAddMixToCart}
                disabled={isAdding}
                className={`flex-1 sm:flex-initial px-6 py-4 rounded-full font-black tracking-wide flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer ${
                  isAdding
                    ? 'bg-emerald-500 text-white scale-[0.98]'
                    : 'bg-primary text-zinc-950 hover:bg-yellow-400 hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                {isAdding ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Pack
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add custom mix
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
