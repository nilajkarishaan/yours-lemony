import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AnimatePresence, motion } from 'framer-motion';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity } = useCart();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal >= 30 || subtotal === 0 ? 0 : 5.99;
  const total = subtotal + shipping;

  const handleCheckoutClick = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-xs"
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-cream dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl z-50 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-500" />
                <h2 className="font-display font-black text-xl text-dark-text dark:text-white">Your Squeeze</h2>
                {cart.length > 0 && (
                  <span className="bg-primary text-zinc-900 font-bold px-2 py-0.5 rounded-full text-xs">
                    {cart.reduce((acc, item) => acc + item.quantity, 0)}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items list */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {cart.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-zinc-900 flex items-center justify-center text-amber-500 mb-2">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-dark-text dark:text-white">Your cart is empty</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-[240px]">
                    Looks like you haven't added any lemonades to your pack yet!
                  </p>
                  <button
                    onClick={() => {
                      onClose();
                      navigate('/shop');
                    }}
                    className="mt-4 px-6 py-2.5 bg-primary text-zinc-950 font-bold rounded-full text-sm shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    Explore Flavors
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    className="flex gap-4 p-4 bg-white/50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 relative group"
                  >
                    {/* Item Image */}
                    <div className="w-20 h-20 rounded-xl bg-amber-50 dark:bg-zinc-800 overflow-hidden flex-shrink-0 flex items-center justify-center p-1">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal hover:scale-110 transition-transform duration-300"
                      />
                    </div>

                    {/* Item Info */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-display font-bold text-sm text-dark-text dark:text-white mb-0.5">
                          {item.name}
                        </h4>
                        <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mb-1">
                          {item.flavor}
                        </p>
                        
                        {/* Custom Options Details */}
                        {item.isCustom && item.customOptions && (
                          <div className="text-[10px] text-zinc-400 dark:text-zinc-500 flex flex-wrap gap-x-2 gap-y-0.5 border-t border-zinc-100 dark:border-zinc-800 pt-1 mt-1">
                            <span>Sweet: {item.customOptions.sweetness}%</span>
                            <span>Ice: {item.customOptions.ice}%</span>
                            <span>{item.customOptions.sparkling ? 'Sparkling' : 'Still'}</span>
                            {item.customOptions.flavors.length > 0 && (
                              <span className="w-full text-[9px] italic">
                                Add-ins: {item.customOptions.flavors.join(', ')}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Controls Row */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-3 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 rounded-full">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-0.5 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 dark:text-zinc-400 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-bold text-xs text-dark-text dark:text-white w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-0.5 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 dark:text-zinc-400 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-display font-black text-sm text-dark-text dark:text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Delete button absolute */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="absolute top-2 right-2 p-1.5 rounded-full opacity-0 group-hover:opacity-100 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-zinc-400 hover:text-rose-500 transition-all duration-200"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Calculation */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/40">
                <div className="flex flex-col gap-2.5 mb-6 text-sm">
                  <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                    <span>Subtotal</span>
                    <span className="font-bold text-dark-text dark:text-zinc-200">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                    <span>Shipping</span>
                    <span className="font-bold text-dark-text dark:text-zinc-200">
                      {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-[10px] text-amber-600 dark:text-amber-400 text-right font-medium">
                      Spend ${(30 - subtotal).toFixed(2)} more for FREE shipping!
                    </p>
                  )}
                  <div className="flex justify-between font-display font-black text-lg border-t border-zinc-200 dark:border-zinc-800 pt-3 mt-1">
                    <span className="text-dark-text dark:text-white">Total</span>
                    <span className="text-dark-text dark:text-white">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckoutClick}
                  className="w-full py-4 bg-primary text-zinc-950 font-black tracking-wide rounded-full flex items-center justify-center gap-2 hover:bg-yellow-400 transition-all shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
