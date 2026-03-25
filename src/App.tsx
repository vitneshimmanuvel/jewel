/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { MobileNav } from "./components/MobileNav";
import { CartDrawer } from "./components/CartDrawer";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { CartProvider } from "./context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="bg-ivory min-h-screen font-sans text-charcoal selection:bg-gold selection:text-white flex flex-col">
          <CustomCursor />
          <Navbar />
          <CartDrawer />
          
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
            </Routes>
          </div>

          <Footer />
          <MobileNav />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

