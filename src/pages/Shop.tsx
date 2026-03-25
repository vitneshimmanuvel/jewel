import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { products, Product } from '@/data/products';
import { useCart } from '@/context/CartContext';

const categories = ["All", "Bridal", "Everyday", "High Jewellery", "Classics"];

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && categories.includes(cat)) {
      setActiveCategory(cat);
    } else if (!cat) {
      setActiveCategory('All');
    }
  }, [searchParams]);

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
    setSearchParams(cat === 'All' ? {} : { category: cat });
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-serif text-charcoal font-light mb-4">The Collection</h1>
          <p className="text-charcoal/60 font-sans font-light max-w-xl mx-auto">
            Discover our masterfully crafted pieces, designed to elevate every moment.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`text-[10px] md:text-xs uppercase tracking-[0.2em] pb-1 border-b transition-colors ${
                activeCategory === cat 
                  ? 'border-gold text-gold' 
                  : 'border-transparent text-charcoal/50 hover:text-charcoal'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={product.id}
                className="group cursor-pointer flex flex-col"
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
                  
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out hidden md:block">
                    <button 
                      onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                      className="w-full bg-white/90 backdrop-blur-sm text-charcoal py-3 text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-gold hover:text-white transition-colors"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
                <div className="text-center md:text-left flex-1 flex flex-col">
                  <h4 className="font-serif text-base md:text-lg text-charcoal mb-1 font-light">{product.name}</h4>
                  <p className="font-sans text-sm text-charcoal/60 mt-auto">${product.price.toLocaleString()}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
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
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
              
              <div className="w-full md:w-1/2 aspect-square md:aspect-auto">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-center bg-white">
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
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
