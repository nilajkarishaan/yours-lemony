import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { ToastContainer } from './Toast';
import { LeafAnimation } from './LeafAnimation';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col justify-between relative bg-cream dark:bg-zinc-950 transition-colors duration-500">
      {/* Background Animated Lemons/Leaves */}
      <LeafAnimation />

      {/* Navigation header */}
      <Navbar onOpenCart={() => setIsCartOpen(true)} />

      {/* Global Toast Container */}
      <ToastContainer />

      {/* Shopping Cart Slider Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Main viewport */}
      <main className="flex-1 relative z-10">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
