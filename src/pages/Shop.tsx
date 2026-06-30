import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { QuickView } from '../components/QuickView';
import { AnimatePresence, motion } from 'framer-motion';

export const Shop: React.FC = () => {
  const location = useLocation();
  const { products, wishlist } = useCart();
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Read initial filter from query params (e.g., when clicking wishlist icon in navbar)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const filterParam = params.get('filter');
    if (filterParam === 'wishlist') {
      setSelectedFilter('wishlist');
    } else {
      setSelectedFilter('all');
    }
  }, [location]);

  const filterCategories = [
    { id: 'all', name: 'All' },
    { id: 'classic', name: 'Classic' },
    { id: 'fruity', name: 'Fruity' },
    { id: 'sparkling', name: 'Sparkling' },
    { id: 'herbal', name: 'Herbal' },
    { id: 'wishlist', name: '❤ Wishlist' },
  ];

  // Helper checks for categorizing products
  const matchesCategory = (product: Product, category: string) => {
    if (category === 'all') return true;
    if (category === 'wishlist') return wishlist.includes(product.id);
    if (category === 'classic') return product.id === 'classic';
    if (category === 'sparkling') return product.id === 'sparkling';
    if (category === 'herbal') return product.id === 'mint';
    if (category === 'fruity') {
      return product.id === 'strawberry' || product.id === 'mango' || product.id === 'blueberry';
    }
    return true;
  };

  // Search, Filter, and Sort products
  const filteredProducts = products
    .filter((product) => matchesCategory(product, selectedFilter))
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      // Default (featured) - return standard list order
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative">
      {/* Title Header */}
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-amber-500 text-xs font-black uppercase tracking-widest">Our Pack</span>
        <h1 className="font-display font-black text-4xl sm:text-5xl text-dark-text dark:text-white mt-2 mb-4">
          Browse the Squeeze
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">
          Pure organic lemon juice blended with fresh fruits. Select a bottle to see ingredients, nutrition charts, or customize one yourself!
        </p>
      </div>

      {/* Control panel (Search, Filters, Sort) */}
      <div className="flex flex-col gap-6 mb-12 bg-white/40 dark:bg-zinc-900/40 p-6 rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50 backdrop-blur-md">
        
        {/* Search & Sort inputs */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between w-full">
          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search flavors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 dark:bg-zinc-950 transition-colors"
            />
          </div>

          {/* Sort selection dropdown */}
          <div className="flex items-center gap-2.5 w-full md:w-auto">
            <SlidersHorizontal className="w-4 h-4 text-zinc-400" />
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide hidden sm:inline">Sort By</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 md:flex-initial px-4 py-3 rounded-full border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 dark:bg-zinc-950 text-dark-text dark:text-zinc-300 font-medium cursor-pointer"
            >
              <option value="featured">Featured Pack</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Filter Categories Row */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-t border-zinc-100 dark:border-zinc-800/80 pt-4">
          {filterCategories.map((cat) => {
            const isSelected = selectedFilter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedFilter(cat.id)}
                className={`px-5 py-2 rounded-full font-bold text-xs whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-zinc-900 dark:bg-primary text-white dark:text-zinc-950 scale-100 shadow-sm'
                    : 'bg-white/50 dark:bg-zinc-950/40 text-zinc-500 border border-zinc-200 dark:border-zinc-800/80 hover:text-dark-text dark:hover:text-zinc-300'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid listing */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-400">
            <Search className="w-7 h-7" />
          </div>
          <h3 className="font-display font-bold text-lg text-dark-text dark:text-white">No lemonades found</h3>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-[280px]">
            {selectedFilter === 'wishlist'
              ? 'Your wishlist is looking dry! Browse our flavors and hit the heart icon to save your favorites.'
              : 'Try checking your spelling or filter settings, or clear the search bar.'}
          </p>
          <button
            onClick={() => {
              setSearch('');
              setSelectedFilter('all');
            }}
            className="mt-2 px-5 py-2 bg-primary text-zinc-950 font-bold rounded-full text-xs shadow-sm hover:scale-105 transition-all cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <ProductCard product={p} onQuickView={(prod) => setSelectedProduct(prod)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Quick View modal */}
      {selectedProduct && (
        <QuickView product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
};
