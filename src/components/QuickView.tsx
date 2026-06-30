import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, Plus, Minus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../context/CartContext';
import { AnimatePresence, motion } from 'framer-motion';

interface QuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickView: React.FC<QuickViewProps> = ({ product, onClose }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'ingredients' | 'nutrition'>('details');
  const [isAdding, setIsAdding] = useState(false);

  if (!product) return null;

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      flavor: product.name.split(' ')[0],
    }, quantity);

    setTimeout(() => {
      setIsAdding(false);
      onClose();
      setQuantity(1); // Reset
    }, 1000);
  };

  const handleQuantityChange = (val: number) => {
    if (val < 1) return;
    setQuantity(val);
  };

  const colorClasses: Record<string, { bg: string, text: string, ring: string, border: string }> = {
    'lemon-yellow': { bg: 'bg-yellow-400/10 dark:bg-yellow-400/5', text: 'text-amber-500', ring: 'ring-yellow-400', border: 'border-yellow-400/30' },
    'strawberry-pink': { bg: 'bg-rose-500/10 dark:bg-rose-500/5', text: 'text-rose-500', ring: 'ring-rose-500', border: 'border-rose-500/30' },
    'mint-green': { bg: 'bg-emerald-500/10 dark:bg-emerald-500/5', text: 'text-emerald-500', ring: 'ring-emerald-500', border: 'border-emerald-500/30' },
    'sparkling-silver': { bg: 'bg-zinc-400/15 dark:bg-zinc-400/10', text: 'text-zinc-500 dark:text-zinc-400', ring: 'ring-zinc-400', border: 'border-zinc-400/30' },
    'mango-orange': { bg: 'bg-orange-500/10 dark:bg-orange-500/5', text: 'text-orange-500', ring: 'ring-orange-500', border: 'border-orange-500/30' },
    'blueberry-blue': { bg: 'bg-blue-500/10 dark:bg-blue-500/5', text: 'text-blue-500', ring: 'ring-blue-500', border: 'border-blue-500/30' }
  };

  const currentTheme = colorClasses[product.colorName] || colorClasses['lemon-yellow'];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="w-full max-w-3xl bg-cream dark:bg-zinc-950 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl relative overflow-hidden grid grid-cols-1 md:grid-cols-2 z-10 max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible"
        >
          {/* Close button absolute */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full glassmorphism text-zinc-400 hover:text-dark-text dark:hover:text-white transition-colors z-20 cursor-pointer"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Product Image Showcase */}
          <div className={`p-8 ${currentTheme.bg} border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 flex items-center justify-center relative`}>
            <div className="absolute w-48 h-48 rounded-full bg-white/20 dark:bg-white/5 filter blur-3xl opacity-50" />
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-h-[300px] md:max-h-[380px] object-contain mix-blend-multiply dark:mix-blend-normal transform hover:scale-105 transition-transform duration-500 z-10"
            />
          </div>

          {/* Right: Info Panels */}
          <div className="p-8 flex flex-col justify-between">
            <div>
              {/* Reviews and Title */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-bold text-dark-text dark:text-zinc-200">{product.rating}</span>
                  <span className="text-xs text-zinc-400">({product.reviewsCount} reviews)</span>
                </div>
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-2 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-all cursor-pointer`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>
              </div>

              <h2 className="font-display font-black text-2xl md:text-3xl text-dark-text dark:text-white mb-1">
                {product.name}
              </h2>
              <p className={`text-sm font-medium ${currentTheme.text} mb-5`}>
                {product.tagline}
              </p>

              {/* Tabs Menu */}
              <div className="flex gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-2 mb-4">
                {(['details', 'ingredients', 'nutrition'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-xs font-black uppercase tracking-wider relative pb-2 transition-colors cursor-pointer ${
                      activeTab === tab
                        ? 'text-amber-500'
                        : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div
                        layoutId="activeModalTabIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 rounded-full"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tabs Content */}
              <div className="min-h-[120px] text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed mb-6">
                {activeTab === 'details' && (
                  <p>{product.description}</p>
                )}

                {activeTab === 'ingredients' && (
                  <ul className="grid grid-cols-2 gap-2">
                    {product.ingredients.map((ing) => (
                      <li key={ing} className="flex items-center gap-2 text-xs">
                        <span className="w-1.5 h-1.5 bg-amber-400 rounded-full flex-shrink-0" />
                        {ing}
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'nutrition' && (
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(product.nutrition).map(([key, val]) => (
                      <div key={key} className="bg-white/40 dark:bg-zinc-900/40 p-2.5 rounded-xl border border-zinc-200/50 dark:border-zinc-800/50 flex justify-between items-center text-xs">
                        <span className="capitalize text-zinc-400">{key}</span>
                        <span className="font-bold text-dark-text dark:text-white">{val}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Price, Quantity, Checkout Footer */}
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500 uppercase tracking-wide font-black">Price</span>
                  <p className="font-display font-black text-2xl text-dark-text dark:text-white">
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                </div>

                {/* Quantity selector */}
                <div className="flex items-center gap-3.5 bg-zinc-100 dark:bg-zinc-800 px-3.5 py-1.5 rounded-full border border-zinc-200/30 dark:border-zinc-700/30">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    className="p-1 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold text-sm text-dark-text dark:text-white w-6 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    className="p-1 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Add to Pack Button */}
              <button
                onClick={handleAddToCart}
                disabled={isAdding}
                className={`w-full py-4 rounded-full font-black tracking-wide flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg cursor-pointer ${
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
                    <ShoppingBag className="w-4 h-4" /> Add to Pack
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
