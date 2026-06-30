import React, { useState } from 'react';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../context/CartContext';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    
    addToCart({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      flavor: product.name.split(' ')[0], // E.g., 'Classic' from 'Classic Lemonade'
    });

    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const isFavorited = isInWishlist(product.id);

  // Flavor specific color maps for backgrounds and text
  const colorClasses: Record<string, { bg: string, text: string, ring: string }> = {
    'lemon-yellow': { bg: 'bg-yellow-400/10 dark:bg-yellow-400/5', text: 'text-amber-500', ring: 'ring-yellow-400' },
    'strawberry-pink': { bg: 'bg-rose-500/10 dark:bg-rose-500/5', text: 'text-rose-500', ring: 'ring-rose-500' },
    'mint-green': { bg: 'bg-emerald-500/10 dark:bg-emerald-500/5', text: 'text-emerald-500', ring: 'ring-emerald-500' },
    'sparkling-silver': { bg: 'bg-zinc-400/15 dark:bg-zinc-400/10', text: 'text-zinc-500 dark:text-zinc-400', ring: 'ring-zinc-400' },
    'mango-orange': { bg: 'bg-orange-500/10 dark:bg-orange-500/5', text: 'text-orange-500', ring: 'ring-orange-500' },
    'blueberry-blue': { bg: 'bg-blue-500/10 dark:bg-blue-500/5', text: 'text-blue-500', ring: 'ring-blue-500' }
  };

  const currentTheme = colorClasses[product.colorName] || colorClasses['lemon-yellow'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="glassmorphism-card rounded-3xl p-5 flex flex-col justify-between h-full group relative focus-within:ring-2 focus-within:ring-amber-400 focus-within:ring-offset-2 focus-within:ring-offset-cream dark:focus-within:ring-offset-zinc-950"
    >
      {/* Badge (e.g., "Best Seller") */}
      {product.badge && (
        <span className="absolute top-4 left-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full z-10 shadow-sm">
          {product.badge}
        </span>
      )}

      {/* Heart Wishlist Trigger */}
      <button
        onClick={handleHeartClick}
        className="absolute top-4 right-4 p-2 rounded-full glassmorphism text-zinc-400 hover:text-rose-500 transition-colors z-10 cursor-pointer"
        aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
      >
        <motion.div
          animate={{ scale: isFavorited ? [1, 1.25, 1] : 1 }}
          transition={{ duration: 0.3 }}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-rose-500 text-rose-500' : ''}`} />
        </motion.div>
      </button>

      {/* Interactive Image Container */}
      <div
        onClick={() => onQuickView(product)}
        className={`w-full aspect-square rounded-2xl ${currentTheme.bg} flex items-center justify-center p-6 relative overflow-hidden mb-5 cursor-pointer`}
      >
        {/* Subtle background glow */}
        <div className={`absolute w-32 h-32 rounded-full filter blur-2xl opacity-30 ${product.colorName === 'sparkling-silver' ? 'bg-zinc-400' : `bg-${product.colorName.split('-')[0]}-400`}`} />

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal transform scale-90 group-hover:scale-100 group-hover:rotate-3 transition-all duration-500 ease-out relative z-10"
        />

        {/* Hover overlay quick view button */}
        <div className="absolute inset-0 bg-black/10 dark:bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 z-20">
          <span className="px-4 py-2 bg-white/95 dark:bg-zinc-950/95 font-bold text-xs rounded-full flex items-center gap-1.5 shadow-md text-dark-text dark:text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <Eye className="w-3.5 h-3.5" /> Quick View
          </span>
        </div>
      </div>

      {/* Detail Description */}
      <div>
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold text-dark-text dark:text-zinc-200">{product.rating}</span>
          <span className="text-[10px] text-zinc-400 dark:text-zinc-500">({product.reviewsCount} reviews)</span>
        </div>

        <h3
          onClick={() => onQuickView(product)}
          className="font-display font-black text-lg text-dark-text dark:text-white mb-1.5 hover:text-amber-500 transition-colors cursor-pointer"
        >
          {product.name}
        </h3>
        
        <p className="text-zinc-500 dark:text-zinc-400 text-xs line-clamp-2 leading-relaxed mb-4">
          {product.description}
        </p>
      </div>

      {/* Price and CTA Row */}
      <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80 pt-4 mt-auto">
        <span className="font-display font-black text-xl text-dark-text dark:text-white">
          ${product.price.toFixed(2)}
        </span>

        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full font-bold text-xs transition-all shadow-sm hover:shadow-md cursor-pointer ${
            isAdding
              ? 'bg-emerald-500 text-white hover:bg-emerald-600 scale-95'
              : 'bg-primary text-zinc-950 hover:bg-yellow-400 hover:scale-105 active:scale-95'
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          {isAdding ? 'Adding...' : 'Add to Pack'}
        </button>
      </div>
    </motion.div>
  );
};
