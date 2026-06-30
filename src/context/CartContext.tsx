import React, { createContext, useContext, useEffect, useState } from 'react';

export interface CustomOptions {
  sweetness: number; // percentage (0, 25, 50, 75, 100)
  ice: number; // percentage (0, 25, 50, 75, 100)
  sparkling: boolean; // still or sparkling
  flavors: string[]; // up to 3 fruit flavors
}

export interface CartItem {
  id: string; // For custom items, this will be unique (e.g., custom-12345)
  productId: string; // E.g., 'classic', 'custom'
  name: string;
  price: number;
  quantity: number;
  image: string;
  flavor: string;
  isCustom?: boolean;
  customOptions?: CustomOptions;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  colorName: string; // for theme accents
  badge?: string;
  description: string;
  tagline: string;
  ingredients: string[];
  nutrition: {
    calories: number;
    sugar: string;
    carbs: string;
    sodium: string;
  };
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

interface CartContextType {
  cart: CartItem[];
  wishlist: string[];
  toasts: ToastMessage[];
  products: Product[];
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  addToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const PRODUCTS: Product[] = [
  {
    id: 'classic',
    name: 'Classic Lemonade',
    price: 4.99,
    rating: 4.9,
    reviewsCount: 124,
    image: '/images/classic.jpg',
    colorName: 'lemon-yellow',
    badge: 'Best Seller',
    tagline: 'Freshly squeezed happiness, simplified.',
    description: 'Our signature recipe. Handcrafted with organic, cold-pressed Sicilian lemons, pure cane sugar, and crystal clear water. Perfectly balanced, incredibly crisp, and deeply refreshing.',
    ingredients: ['Filtered Water', 'Organic Lemon Juice', 'Organic Cane Sugar'],
    nutrition: { calories: 110, sugar: '24g', carbs: '26g', sodium: '10mg' }
  },
  {
    id: 'strawberry',
    name: 'Strawberry Lemonade',
    price: 5.49,
    rating: 4.8,
    reviewsCount: 98,
    image: '/images/strawberry.jpg',
    colorName: 'strawberry-pink',
    badge: 'Popular',
    tagline: 'Sweet organic berries meet zesty lemon juice.',
    description: 'A beautiful summer sunset in a bottle. We blend fresh, ripe organic strawberries into our classic lemonade base for a sweet, fruity twist that keeps you coming back for more.',
    ingredients: ['Filtered Water', 'Organic Lemon Juice', 'Organic Strawberry Purée', 'Organic Cane Sugar'],
    nutrition: { calories: 120, sugar: '26g', carbs: '28g', sodium: '12mg' }
  },
  {
    id: 'mint',
    name: 'Mint Lemonade',
    price: 5.29,
    rating: 4.7,
    reviewsCount: 64,
    image: '/images/mint.jpg',
    colorName: 'mint-green',
    tagline: 'A cooling breeze of garden-fresh mint leaves.',
    description: 'Incredibly cooling and herbal. Fresh garden mint leaves are muddled and cold-infused into our lemonade, creating an aromatic and refreshing drink that is perfect for hot afternoons.',
    ingredients: ['Filtered Water', 'Organic Lemon Juice', 'Organic Mint Leaf Extract', 'Organic Cane Sugar'],
    nutrition: { calories: 105, sugar: '22g', carbs: '24g', sodium: '10mg' }
  },
  {
    id: 'sparkling',
    name: 'Sparkling Lemonade',
    price: 5.99,
    rating: 4.6,
    reviewsCount: 47,
    image: '/images/sparkling.jpg',
    colorName: 'sparkling-silver',
    badge: 'New Release',
    tagline: 'Fizzy, effervescent, and delightfully sharp.',
    description: 'Premium carbonated spring water combined with cold-pressed lemon juice. Highly effervescent, clean, and refreshing, with a crisp bubbled finish that dances on the tongue.',
    ingredients: ['Carbonated Spring Water', 'Organic Lemon Juice', 'Organic Cane Sugar'],
    nutrition: { calories: 95, sugar: '20g', carbs: '22g', sodium: '15mg' }
  },
  {
    id: 'mango',
    name: 'Mango Lemonade',
    price: 5.79,
    rating: 4.9,
    reviewsCount: 86,
    image: '/images/mango.jpg',
    colorName: 'mango-orange',
    badge: 'Limited Edition',
    tagline: 'A lush tropical escape in every single sip.',
    description: 'Rich, smooth organic mango purée folded into our tart lemon blend. Velvety, bold, and bursting with tropical flavor, it is sunshine captured in a bottle.',
    ingredients: ['Filtered Water', 'Organic Lemon Juice', 'Organic Mango Purée', 'Organic Cane Sugar'],
    nutrition: { calories: 130, sugar: '28g', carbs: '31g', sodium: '10mg' }
  },
  {
    id: 'blueberry',
    name: 'Blueberry Lemonade',
    price: 5.69,
    rating: 4.8,
    reviewsCount: 72,
    image: '/images/blueberry.jpg',
    colorName: 'blueberry-blue',
    tagline: 'A sweet berry wave with a tart citrus splash.',
    description: 'Juicy, wild blueberries muddled into our signature lemonade base. It has a beautiful deep purple-blue hue, a rich berry aroma, and a fantastic sweet-tart profile.',
    ingredients: ['Filtered Water', 'Organic Lemon Juice', 'Organic Blueberry Juice', 'Organic Cane Sugar'],
    nutrition: { calories: 125, sugar: '27g', carbs: '29g', sodium: '11mg' }
  }
];

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    
    // Auto-remove toast after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addToCart = (item: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
    setCart(prev => {
      // For custom items, check if a custom item with the exact same custom options already exists
      const existingIndex = prev.findIndex(i => {
        if (i.id !== item.id) return false;
        if (i.isCustom && item.isCustom) {
          // Compare custom options
          const opt1 = i.customOptions;
          const opt2 = item.customOptions;
          if (!opt1 || !opt2) return false;
          return (
            opt1.sweetness === opt2.sweetness &&
            opt1.ice === opt2.ice &&
            opt1.sparkling === opt2.sparkling &&
            JSON.stringify(opt1.flavors.sort()) === JSON.stringify(opt2.flavors.sort())
          );
        }
        return true;
      });

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        addToast(`Updated quantity of ${item.name} in cart!`, 'success');
        return updated;
      }

      addToast(`Added ${item.name} to cart!`, 'success');
      return [...prev, { ...item, quantity }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const item = prev.find(i => i.id === itemId);
      if (item) {
        addToast(`Removed ${item.name} from cart.`, 'info');
      }
      return prev.filter(i => i.id !== itemId);
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev => prev.map(i => (i.id === itemId ? { ...i, quantity } : i)));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const isFav = prev.includes(productId);
      const product = PRODUCTS.find(p => p.id === productId);
      const name = product ? product.name : 'Item';

      if (isFav) {
        addToast(`Removed ${name} from wishlist.`, 'info');
        return prev.filter(id => id !== productId);
      } else {
        addToast(`Added ${name} to wishlist!`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        toasts,
        products: PRODUCTS,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        addToast,
        removeToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
