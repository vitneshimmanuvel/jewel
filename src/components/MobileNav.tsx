import { Home, Diamond, Heart, ShoppingBag } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const { setIsCartOpen, cart } = useCart();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const location = useLocation();

  return (
    <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-xl border border-white/40 z-50 px-6 py-3 flex justify-between items-center shadow-2xl rounded-full w-[90%] max-w-[360px]">
      <Link
        to="/"
        className={cn(
          "flex flex-col items-center justify-center transition-colors group",
          location.pathname === "/" ? "text-gold" : "text-charcoal/60 hover:text-gold"
        )}
      >
        <Home className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
        <span className="text-[9px] uppercase tracking-widest font-medium">Home</span>
      </Link>
      <Link
        to="/shop"
        className={cn(
          "flex flex-col items-center justify-center transition-colors group",
          location.pathname === "/shop" ? "text-gold" : "text-charcoal/60 hover:text-gold"
        )}
      >
        <Diamond className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
        <span className="text-[9px] uppercase tracking-widest font-medium">Collections</span>
      </Link>
      <a
        href="#"
        className="flex flex-col items-center justify-center text-charcoal/60 hover:text-gold transition-colors group"
      >
        <Heart className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
        <span className="text-[9px] uppercase tracking-widest font-medium">Wishlist</span>
      </a>
      <button
        onClick={() => setIsCartOpen(true)}
        className="flex flex-col items-center justify-center text-charcoal/60 hover:text-gold transition-colors group relative"
      >
        <ShoppingBag className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
        {cartCount > 0 && (
          <span className="absolute -top-1 right-2 w-3.5 h-3.5 bg-gold rounded-full flex items-center justify-center text-[8px] text-white font-bold">
            {cartCount}
          </span>
        )}
        <span className="text-[9px] uppercase tracking-widest font-medium">Bag</span>
      </button>
    </div>
  );
}
