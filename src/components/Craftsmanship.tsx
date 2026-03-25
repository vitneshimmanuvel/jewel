import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Craftsmanship() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section id="craftsmanship" ref={ref} className="py-20 md:py-32 bg-ivory relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-xs md:text-sm uppercase tracking-[0.3em] text-gold mb-3 md:mb-4 font-sans font-medium">
              The Maison
            </h2>
            <h3 className="text-3xl md:text-5xl font-serif text-charcoal mb-6 md:mb-8 font-light">
              Artistry in Every Detail
            </h3>
            <p className="text-charcoal/70 font-sans font-light leading-relaxed text-base md:text-lg">
              Every piece tells a story of precision, heritage, and artistry. Our master craftsmen blend traditional techniques with modern innovation to create heirlooms that last lifetimes.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            className="relative h-[50vh] md:h-[70vh] w-full overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.img
              style={{ y }}
              src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000"
              alt="Jewellery Craftsmanship"
              className="absolute inset-0 w-full h-[120%] object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="flex flex-col space-y-10 md:space-y-12">
            {[
              {
                title: "Ethical Sourcing",
                desc: "We meticulously select only the finest, conflict-free diamonds and precious stones from responsible sources worldwide.",
              },
              {
                title: "Masterful Design",
                desc: "Our Parisian-trained designers sketch each concept by hand, ensuring every angle captures and reflects light perfectly.",
              },
              {
                title: "Precision Setting",
                desc: "Using microscopes, our setters secure each stone with microscopic prongs, creating a seamless surface of brilliance.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative pl-6 md:pl-8 border-l border-gold/30 group"
              >
                <div className="absolute left-0 top-0 w-[1px] h-0 bg-gold transition-all duration-1000 group-hover:h-full" />
                <h4 className="text-lg md:text-xl font-serif text-charcoal mb-2 md:mb-3 font-light">{item.title}</h4>
                <p className="text-charcoal/60 font-sans font-light leading-relaxed text-sm md:text-base">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
