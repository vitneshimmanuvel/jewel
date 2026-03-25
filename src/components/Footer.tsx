import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <h2 className="text-2xl font-serif font-semibold tracking-wider text-gold mb-6">
              SHREE VELMAIYL
            </h2>
            <p className="text-ivory/60 font-sans font-light leading-relaxed text-sm mb-8 max-w-xs">
              Crafting timeless elegance and modern luxury for those who appreciate the extraordinary.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center text-ivory/80 hover:bg-gold hover:text-charcoal hover:border-gold transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm uppercase tracking-widest text-gold mb-6 font-medium">Collections</h3>
            <ul className="space-y-4">
              {["High Jewellery", "Bridal", "Everyday Elegance", "Watches", "Gifts"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-ivory/70 hover:text-gold text-sm transition-colors font-light">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest text-gold mb-6 font-medium">The Maison</h3>
            <ul className="space-y-4">
              {["Our Story", "Craftsmanship", "Sustainability", "Careers", "Press"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-ivory/70 hover:text-gold text-sm transition-colors font-light">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm uppercase tracking-widest text-gold mb-6 font-medium">Contact Us</h3>
            <ul className="space-y-4 text-sm text-ivory/70 font-light">
              <li>+91 9080906300</li>
              <li>concierge@shreevelmaiyl.com</li>
              <li className="pt-4">
                <p className="text-ivory mb-2">Flagship Boutique</p>
                <p>89, New Market Street</p>
                <p>Ramraj Nagar, Kamatchi Amman</p>
                <p>Tiruppur, Tamil Nadu</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ivory/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-ivory/40 text-xs font-light">
            © {new Date().getFullYear()} Shree Velmaiyl Jewellery. All rights reserved.
          </p>
          <div className="flex space-x-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
              <a key={link} href="#" className="text-ivory/40 hover:text-gold text-xs font-light transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
