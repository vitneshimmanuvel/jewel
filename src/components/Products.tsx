import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { products, Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

const displayProducts = products.slice(0, 4);

export function Products() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();

  return (
    <section id="products" className="py-20 md:py-32 bg-champagne/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xs md:text-sm uppercase tracking-[0.3em] text-gold mb-3 md:mb-4 font-sans font-medium">
              Latest Arrivals
            </h2>
            <h3 className="text-3xl md:text-5xl font-serif text-charcoal font-light">
              New Masterpieces
            </h3>
          </motion.div>
          <Link to="/shop" className="text-[10px] md:text-xs uppercase tracking-[0.2em] border-b border-charcoal/30 pb-1 hover:border-gold hover:text-gold transition-colors">
            View All
          </Link>
        </div>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex overflow-x-auto md:grid md:grid-cols-4 gap-4 md:gap-8 pb-8 md:pb-0 snap-x snap-mandatory hide-scrollbar -mx-6 px-6 md:mx-0 md:px-0">
          {displayProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="min-w-[260px] w-[75vw] md:w-auto md:min-w-0 snap-center shrink-0 group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative aspect-[4/5] mb-5 overflow-hidden bg-white">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transform transition-transform duration-1000 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                
                {/* Quick View Button */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out hidden md:block">
                  <button 
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                    className="w-full bg-white/90 backdrop-blur-sm text-charcoal py-3 text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-gold hover:text-white transition-colors"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
              <div className="text-center md:text-left">
                <h4 className="font-serif text-base md:text-lg text-charcoal mb-1 md:mb-2 font-light">{product.name}</h4>
                <p className="font-sans text-sm text-charcoal/60">${product.price.toLocaleString()}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <div className="absolute inset-0 bg-charcoal/80 backdrop-blur-md" onClick={() => setSelectedProduct(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-ivory w-full max-w-4xl overflow-hidden flex flex-col md:flex-row shadow-2xl rounded-sm"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 p-2 text-charcoal/50 hover:text-charcoal transition-colors bg-white/50 backdrop-blur-sm rounded-full md:bg-transparent"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-full md:w-1/2 aspect-square md:aspect-auto">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold mb-3">{selectedProduct.category}</p>
                <h3 className="text-2xl md:text-3xl font-serif text-charcoal mb-2 font-light">{selectedProduct.name}</h3>
                <p className="text-lg md:text-xl font-sans text-gold mb-6">${selectedProduct.price.toLocaleString()}</p>
                <div className="w-12 h-[1px] bg-charcoal/20 mb-6" />
                <p className="text-charcoal/70 font-sans font-light leading-relaxed mb-8 text-sm md:text-base">
                  {selectedProduct.description}
                </p>
                <button 
                  onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}
                  className="w-full bg-charcoal text-ivory py-4 uppercase tracking-[0.2em] text-xs hover:bg-gold transition-colors"
                >
                  Add to Bag
                </button>
                <Link 
                  to="/shop"
                  className="w-full mt-3 border border-charcoal/20 text-charcoal py-4 uppercase tracking-[0.2em] text-xs hover:border-charcoal transition-colors flex justify-center"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
