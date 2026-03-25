import { motion } from "motion/react";

const testimonials = [
  {
    quote: "The craftsmanship is unparalleled. My engagement ring catches the light in ways I never thought possible. A true masterpiece.",
    author: "Eleanor V.",
    location: "Paris",
  },
  {
    quote: "Purchasing from Shree Velmaiyl was an experience in itself. The attention to detail and personalized service made it unforgettable.",
    author: "James M.",
    location: "London",
  },
  {
    quote: "I inherited a love for fine jewellery, and this brand exceeds every expectation. Modern elegance with a soul.",
    author: "Sophia L.",
    location: "New York",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-ivory border-t border-charcoal/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-gold mb-4 font-sans font-medium">
            Client Stories
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif text-charcoal">
            Words of Elegance
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-white p-10 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-15px_rgba(212,175,55,0.15)] transition-shadow duration-500 flex flex-col justify-between h-full"
            >
              <div>
                <div className="text-gold text-4xl font-serif leading-none mb-6">"</div>
                <p className="text-charcoal/70 font-sans font-light leading-relaxed italic mb-8">
                  {item.quote}
                </p>
              </div>
              <div className="mt-auto">
                <div className="w-8 h-[1px] bg-gold mb-4" />
                <p className="font-serif text-charcoal text-lg">{item.author}</p>
                <p className="text-xs uppercase tracking-widest text-charcoal/50 mt-1">{item.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
