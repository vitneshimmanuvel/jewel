import { motion } from "motion/react";
import { Link } from "react-router-dom";

const collections = [
  {
    title: "Bridal Collection",
    category: "Bridal",
    image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&q=80&w=1000",
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    title: "Everyday Elegance",
    category: "Everyday",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=1000",
    colSpan: "col-span-1",
  },
  {
    title: "High Jewellery",
    category: "High Jewellery",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1000",
    colSpan: "col-span-1",
  },
  {
    title: "Gold Classics",
    category: "Classics",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=1000",
    colSpan: "col-span-1 md:col-span-2",
  },
];

export function Collections() {
  return (
    <section id="collections" className="py-20 md:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-xs md:text-sm uppercase tracking-[0.3em] text-gold mb-4 font-sans font-medium">
            Curated For You
          </h2>
          <h3 className="text-3xl md:text-5xl font-serif text-charcoal font-light">
            Featured Collections
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {collections.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative group overflow-hidden bg-charcoal aspect-[3/4] md:aspect-auto ${item.colSpan} cursor-pointer`}
            >
              <Link to={`/shop?category=${item.category}`} className="block w-full h-full">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-700 z-10" />
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transform transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center z-20 p-6 text-center">
                  <h4 className="text-2xl md:text-3xl font-serif text-ivory mb-4 opacity-90 group-hover:opacity-100 transition-opacity duration-500 font-light">
                    {item.title}
                  </h4>
                  <div className="w-0 h-[1px] bg-gold transition-all duration-700 ease-out group-hover:w-16" />
                  <span className="mt-4 text-[10px] md:text-xs uppercase tracking-[0.2em] text-gold opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    Discover
                  </span>
                </div>
                {/* Soft glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none bg-gradient-to-t from-gold/30 via-transparent to-transparent z-10 mix-blend-overlay" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
