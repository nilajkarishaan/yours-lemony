import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { ToastMessage } from '../context/CartContext';

export const Toast: React.FC<ToastMessage> = ({ id, message, type }) => {
  const { removeToast } = useCart();

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-rose-500" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-sky-500" />;
    }
  };

  const getBorderColor = () => {
    switch (type) {
      case 'success':
        return 'border-emerald-500/20';
      case 'error':
        return 'border-rose-500/20';
      case 'info':
      default:
        return 'border-sky-500/20';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      className={`glassmorphism flex items-center justify-between gap-3 p-4 rounded-2xl shadow-xl border ${getBorderColor()} min-w-[280px] max-w-[400px]`}
    >
      <div className="flex items-center gap-3">
        {getIcon()}
        <span className="text-sm font-medium text-dark-text dark:text-zinc-200">{message}</span>
      </div>
      <button
        onClick={() => removeToast(id)}
        className="p-1 rounded-full text-zinc-400 hover:text-dark-text dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

export const ToastContainer: React.FC = () => {
  const { toasts } = useCart();

  return (
    <div className="fixed top-24 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
      <div className="pointer-events-auto flex flex-col gap-3">
        <AnimatePresence>
          {toasts.map((toast) => (
            <Toast key={toast.id} {...toast} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
