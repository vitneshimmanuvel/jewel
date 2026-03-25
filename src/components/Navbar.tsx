import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Search, ShoppingBag } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

export function Navbar() {
  const { cart, setIsCartOpen } = useCart();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const location = useLocation();
  const isHome = location.pathname === "/";
  
  const [isScrolled, setIsScrolled] = useState(!isHome);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(!isHome || window.scrollY > 50);
    };
    setIsScrolled(!isHome || window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const navLinks = [
    { name: "Collections", href: "/shop" },
    { name: "High Jewellery", href: "/shop?category=High Jewellery" },
    { name: "Bridal", href: "/shop?category=Bridal" },
    { name: "Everyday", href: "/shop?category=Everyday" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-ivory/90 backdrop-blur-md py-4 shadow-sm"
            : "bg-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button
            className={cn("md:hidden transition-colors", isScrolled ? "text-charcoal" : "text-ivory")}
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" strokeWidth={1.5} />
          </button>

          {/* Desktop Links Left */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-[11px] uppercase tracking-[0.2em] font-medium transition-colors",
                  isScrolled ? "text-charcoal/80 hover:text-gold" : "text-ivory/90 hover:text-gold"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Logo */}
          <Link
            to="/"
            className={cn(
              "text-xl md:text-2xl font-serif font-semibold tracking-[0.15em] text-center absolute left-1/2 -translate-x-1/2 transition-colors",
              isScrolled ? "text-charcoal" : "text-ivory"
            )}
          >
            SHREE VELMAIYL
          </Link>

          {/* Desktop Links Right & Icons */}
          <div className="flex items-center space-x-6 md:space-x-8">
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.slice(2).map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    "text-[11px] uppercase tracking-[0.2em] font-medium transition-colors",
                    isScrolled ? "text-charcoal/80 hover:text-gold" : "text-ivory/90 hover:text-gold"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className={cn("flex items-center space-x-4 transition-colors", isScrolled ? "text-charcoal" : "text-ivory")}>
              <button className="hover:text-gold transition-colors hover-trigger">
                <Search className="w-5 h-5" strokeWidth={1.5} />
              </button>
              <button onClick={() => setIsCartOpen(true)} className="hover:text-gold transition-colors hover-trigger relative">
                <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
                {cartCount > 0 ? (
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-gold rounded-full flex items-center justify-center text-[8px] text-white font-bold">
                    {cartCount}
                  </span>
                ) : (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-gold rounded-full border border-transparent"></span>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-ivory/95 backdrop-blur-xl flex flex-col"
          >
            <div className="p-6 flex justify-end">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-charcoal p-2"
              >
                <X className="w-8 h-8" strokeWidth={1} />
              </button>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center space-y-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-4xl font-serif font-light text-charcoal hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="pb-12 flex flex-col items-center"
            >
              <div className="w-[1px] h-12 bg-gold/50 mb-6" />
              <p className="text-[10px] uppercase tracking-[0.3em] text-charcoal/50">Discover Elegance</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
