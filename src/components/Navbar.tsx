import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ShoppingBag, Heart, Sun, Moon, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { AnimatePresence, motion } from 'framer-motion';

interface NavbarProps {
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCart }) => {
  const { cart, wishlist } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Mix Your Own', path: '/customizer' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 w-full glassmorphism transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105 border border-amber-400">
              <img src="/images/logo.jpg" alt="YoursLemony Logo" className="w-full h-full object-cover scale-110" />
            </div>
            <span className="font-display font-black text-2xl tracking-tight text-dark-text dark:text-white">
              Yours<span className="text-amber-500">Lemony</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `font-medium text-sm tracking-wide transition-all duration-200 hover:text-amber-500 relative py-1 focus:outline-none ${
                    isActive
                      ? 'text-amber-500 font-semibold'
                      : 'text-dark-text/75 dark:text-zinc-300'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full border border-dark-text/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 transition-all text-dark-text dark:text-zinc-200 focus:outline-none cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            {/* Wishlist Link */}
            <Link
              to="/shop?filter=wishlist"
              className="p-2.5 rounded-full border border-dark-text/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 transition-all text-dark-text dark:text-zinc-200 relative focus:outline-none"
              aria-label="View wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="p-2.5 rounded-full bg-primary hover:bg-yellow-400 text-dark-text dark:text-zinc-950 font-bold transition-all relative focus:outline-none cursor-pointer flex items-center justify-center shadow-md hover:shadow-lg scale-100 hover:scale-105 active:scale-95"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-black text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Actions Menu Trigger */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-dark-text/10 dark:border-white/10 text-dark-text dark:text-zinc-200"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-4.5 h-4.5" /> : <Sun className="w-4.5 h-4.5" />}
            </button>

            <button
              onClick={onOpenCart}
              className="p-2 rounded-full bg-primary text-dark-text relative"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-zinc-950 text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-full border border-dark-text/10 dark:border-white/10 text-dark-text dark:text-zinc-200"
              aria-label="Open menu"
            >
              <Menu className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Slide-over */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 md:hidden"
            />

            {/* Menu Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[280px] bg-cream dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 p-6 z-50 flex flex-col justify-between md:hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-display font-black text-xl text-dark-text dark:text-white">
                    Menu
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-5">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `text-lg font-medium transition-all ${
                          isActive
                            ? 'text-amber-500 font-bold translate-x-2'
                            : 'text-dark-text dark:text-zinc-300'
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                  <NavLink
                    to="/shop?filter=wishlist"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-dark-text dark:text-zinc-300 flex items-center gap-2"
                  >
                    Wishlist ({wishlistCount})
                  </NavLink>
                </div>
              </div>

              <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center">
                <p className="text-xs text-zinc-400">© 2026 YoursLemony. All rights squeezed.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
