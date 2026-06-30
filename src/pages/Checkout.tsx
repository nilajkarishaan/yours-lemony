import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronRight, CreditCard, MapPin, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { cart, clearCart, addToast } = useCart();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1); // 1: Cart, 2: Shipping, 3: Payment, 4: Success

  // Form states
  const [shippingForm, setShippingForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    country: 'United States',
  });
  const [paymentForm, setPaymentForm] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const [orderId] = useState(() => `YL-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal >= 30 ? 0 : 5.99;
  const total = subtotal + shipping;

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingForm({ ...shippingForm, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentForm({ ...paymentForm, [e.target.name]: e.target.value });
  };

  const validateShipping = () => {
    const { name, email, address, city, zip } = shippingForm;
    if (!name || !email || !address || !city || !zip) {
      addToast('Please fill in all shipping details.', 'error');
      return false;
    }
    if (!email.includes('@')) {
      addToast('Please enter a valid email address.', 'error');
      return false;
    }
    return true;
  };

  const validatePayment = () => {
    const { cardName, cardNumber, expiry, cvv } = paymentForm;
    if (!cardName || !cardNumber || !expiry || !cvv) {
      addToast('Please fill in all payment details.', 'error');
      return false;
    }
    if (cardNumber.replace(/\s/g, '').length !== 16) {
      addToast('Card number must be 16 digits.', 'error');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (cart.length === 0) {
        addToast('Your cart is empty.', 'error');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (validateShipping()) setStep(3);
    }
  };

  const handlePlaceOrder = () => {
    if (!validatePayment()) return;
    setIsSubmitting(true);

    // Simulate order placement processing
    setTimeout(() => {
      setIsSubmitting(false);
      clearCart();
      setStep(4);
      addToast('Order placed successfully!', 'success');
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Title */}
      {step !== 4 && (
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <button
            onClick={() => {
              if (step === 1) navigate('/shop');
              else if (step === 2) setStep(1);
              else if (step === 3) setStep(2);
            }}
            className="flex items-center gap-2 text-zinc-500 hover:text-dark-text dark:hover:text-white text-xs font-black uppercase tracking-wider cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          
          {/* Progress Indicators */}
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${step >= 1 ? 'bg-primary text-zinc-950' : 'text-zinc-400 bg-zinc-100 dark:bg-zinc-800'}`}>Cart</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${step >= 2 ? 'bg-primary text-zinc-950' : 'text-zinc-400 bg-zinc-100 dark:bg-zinc-800'}`}>Shipping</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
            <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${step >= 3 ? 'bg-primary text-zinc-950' : 'text-zinc-400 bg-zinc-100 dark:bg-zinc-800'}`}>Payment</span>
          </div>
        </div>
      )}

      {/* Main body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left main form area */}
        <div className={step === 4 ? "lg:col-span-12 w-full text-center" : "lg:col-span-7 flex flex-col gap-6"}>
          <AnimatePresence mode="wait">
            
            {/* STEP 1: CART RECAP */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glassmorphism-card p-6 md:p-8 rounded-3xl"
              >
                <h2 className="font-display font-black text-xl text-dark-text dark:text-white mb-6 flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-amber-500" /> Review Your Pack
                </h2>

                {cart.length === 0 ? (
                  <p className="text-zinc-500 text-sm py-8">Your cart is empty. Please add items to checkout.</p>
                ) : (
                  <div className="flex flex-col gap-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4 items-center justify-between pb-4 border-b border-zinc-200/50 dark:border-zinc-800/50">
                        <div className="flex gap-3 items-center">
                          <div className="w-12 h-12 bg-white rounded-lg p-1 border border-zinc-100 flex-shrink-0 flex items-center justify-center">
                            <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                          </div>
                          <div>
                            <h4 className="font-display font-bold text-xs text-dark-text dark:text-white">{item.name}</h4>
                            <p className="text-[10px] text-amber-600 font-medium">Qty: {item.quantity} • {item.flavor}</p>
                          </div>
                        </div>
                        <span className="font-display font-black text-sm text-dark-text dark:text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                    <button
                      onClick={handleNextStep}
                      className="w-full mt-6 py-4 bg-primary text-zinc-950 font-black rounded-full text-sm shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                    >
                      Next: Shipping Address
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* STEP 2: SHIPPING FORM */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glassmorphism-card p-6 md:p-8 rounded-3xl"
              >
                <h2 className="font-display font-black text-xl text-dark-text dark:text-white mb-6 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-amber-500" /> Delivery Address
                </h2>
                
                <div className="flex flex-col gap-4 text-left">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-400 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={shippingForm.name}
                      onChange={handleShippingChange}
                      required
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 dark:bg-zinc-950"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-400 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={shippingForm.email}
                      onChange={handleShippingChange}
                      required
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 dark:bg-zinc-950"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-400 mb-2">Street Address</label>
                    <input
                      type="text"
                      name="address"
                      value={shippingForm.address}
                      onChange={handleShippingChange}
                      required
                      placeholder="123 Lemon Tree Lane"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 dark:bg-zinc-950"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-400 mb-2">City</label>
                      <input
                        type="text"
                        name="city"
                        value={shippingForm.city}
                        onChange={handleShippingChange}
                        required
                        placeholder="Orlando"
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 dark:bg-zinc-950"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-400 mb-2">ZIP Code</label>
                      <input
                        type="text"
                        name="zip"
                        value={shippingForm.zip}
                        onChange={handleShippingChange}
                        required
                        placeholder="32801"
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 dark:bg-zinc-950"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleNextStep}
                    className="w-full mt-6 py-4 bg-primary text-zinc-950 font-black rounded-full text-sm shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    Next: Payment Details
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: PAYMENT FORM */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glassmorphism-card p-6 md:p-8 rounded-3xl"
              >
                <h2 className="font-display font-black text-xl text-dark-text dark:text-white mb-6 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-amber-500" /> Simulated Payment
                </h2>

                <div className="flex flex-col gap-4 text-left">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-400 mb-2">Cardholder Name</label>
                    <input
                      type="text"
                      name="cardName"
                      value={paymentForm.cardName}
                      onChange={handlePaymentChange}
                      required
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 dark:bg-zinc-950"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-400 mb-2">Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={paymentForm.cardNumber}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, '').slice(0, 16);
                        // format to XXXX XXXX XXXX XXXX
                        const formatted = val.match(/.{1,4}/g)?.join(' ') || val;
                        setPaymentForm({ ...paymentForm, cardNumber: formatted });
                      }}
                      required
                      placeholder="4000 1234 5678 9010"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 dark:bg-zinc-950"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-400 mb-2">Expiry Date</label>
                      <input
                        type="text"
                        name="expiry"
                        value={paymentForm.expiry}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                          const formatted = val.length >= 2 ? `${val.slice(0, 2)}/${val.slice(2)}` : val;
                          setPaymentForm({ ...paymentForm, expiry: formatted });
                        }}
                        required
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 dark:bg-zinc-950"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-400 mb-2">CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={paymentForm.cvv}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '').slice(0, 3);
                          setPaymentForm({ ...paymentForm, cvv: val });
                        }}
                        required
                        placeholder="123"
                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:border-amber-400 dark:bg-zinc-950"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handlePlaceOrder}
                    disabled={isSubmitting}
                    className="w-full mt-6 py-4 bg-primary hover:bg-yellow-400 disabled:bg-zinc-200 disabled:text-zinc-400 text-zinc-950 font-black rounded-full text-sm shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>Processing...</>
                    ) : (
                      <>Place Order: ${total.toFixed(2)}</>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: ORDER SUCCESS ANIMATION */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md mx-auto py-12 flex flex-col items-center gap-6"
              >
                {/* Large animated success checkmark */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 0.6, type: 'spring' }}
                  className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/30 flex items-center justify-center text-emerald-500 shadow-lg"
                >
                  <CheckCircle2 className="w-12 h-12" />
                </motion.div>

                {/* Sparkling title */}
                <div className="relative">
                  <h2 className="font-display font-black text-3xl text-dark-text dark:text-white">
                    Order Confirmed!
                  </h2>
                  <Sparkles className="absolute -top-4 -right-4 w-5 h-5 text-amber-500 animate-pulse" />
                </div>

                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-sm">
                  Thank you for squeezing with us, <strong className="text-dark-text dark:text-zinc-200">{shippingForm.name}</strong>! Your order is being freshly pressed.
                </p>

                {/* Details box */}
                <div className="w-full bg-white/40 dark:bg-zinc-900/40 p-5 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 text-xs text-left flex flex-col gap-2">
                  <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2 mb-1">
                    <span className="text-zinc-400">Order Reference</span>
                    <span className="font-black text-dark-text dark:text-white">{orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Ship to</span>
                    <span className="font-bold text-dark-text dark:text-zinc-300">{shippingForm.address}, {shippingForm.city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Fresh updates sent to</span>
                    <span className="font-bold text-dark-text dark:text-zinc-300">{shippingForm.email}</span>
                  </div>
                  <div className="flex justify-between border-t border-zinc-100 dark:border-zinc-800 pt-2 mt-1">
                    <span className="text-zinc-400 font-bold">Total Paid</span>
                    <span className="font-black text-sm text-amber-500">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/shop')}
                  className="mt-4 px-8 py-3.5 bg-primary text-zinc-950 font-black rounded-full text-sm shadow-md hover:scale-105 transition-all cursor-pointer"
                >
                  Return to Shop
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right order totals sidebar (hidden in Success screen) */}
        {step !== 4 && (
          <div className="lg:col-span-5 w-full flex flex-col gap-6">
            <div className="glassmorphism-card p-6 rounded-3xl text-sm">
              <h3 className="font-display font-black text-lg text-dark-text dark:text-white mb-4 border-b border-zinc-100 dark:border-zinc-800/80 pb-3">
                Order Summary
              </h3>
              
              <div className="flex flex-col gap-2.5 pb-4 border-b border-zinc-100 dark:border-zinc-800/80">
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
              </div>

              <div className="flex justify-between font-display font-black text-base pt-4">
                <span className="text-dark-text dark:text-white">Total</span>
                <span className="text-dark-text dark:text-white">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Simulated Badge */}
            <div className="bg-amber-100/50 dark:bg-zinc-900/30 p-4 rounded-2xl border border-amber-500/10 text-[11px] text-zinc-500 dark:text-zinc-400 text-left flex items-start gap-2.5">
              <span className="text-lg">🔒</span>
              <p>
                <strong>Secure Checkout.</strong> This is a premium sandbox simulation. No real money or personal card details will be stored or charged.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
