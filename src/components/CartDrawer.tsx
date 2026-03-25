import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, cartTotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-ivory shadow-2xl z-[101] flex flex-col"
          >
            <div className="p-6 border-b border-charcoal/10 flex justify-between items-center bg-white">
              <h2 className="font-serif text-2xl text-charcoal flex items-center gap-3 font-light">
                <ShoppingBag className="w-5 h-5" strokeWidth={1.5} /> Your Bag
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-charcoal/5 rounded-full transition-colors">
                <X className="w-5 h-5 text-charcoal" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-charcoal/40">
                  <ShoppingBag className="w-12 h-12 mb-4 opacity-20" strokeWidth={1} />
                  <p className="font-sans text-xs uppercase tracking-[0.2em]">Your bag is empty</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className="w-24 h-32 overflow-hidden bg-white shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <h3 className="font-serif text-base text-charcoal leading-tight font-light">{item.name}</h3>
                          <p className="text-sm text-gold mt-1">${item.price.toLocaleString()}</p>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] uppercase tracking-widest text-charcoal/60">Qty: {item.quantity}</span>
                          <button onClick={() => removeFromCart(item.id)} className="text-charcoal/40 hover:text-red-500 transition-colors p-1">
                            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-charcoal/10 bg-white">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-sans text-xs uppercase tracking-[0.2em] text-charcoal/60">Subtotal</span>
                  <span className="font-serif text-2xl text-charcoal">${cartTotal.toLocaleString()}</span>
                </div>
                <button className="w-full bg-charcoal text-ivory py-4 uppercase tracking-[0.2em] text-xs hover:bg-gold transition-colors">
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
