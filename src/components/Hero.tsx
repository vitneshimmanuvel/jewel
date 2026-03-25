import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-charcoal">
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60 z-10" />
        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Diamond Necklace"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-20 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto mt-12 md:mt-0"
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-ivory mb-6 tracking-tight text-glow leading-[1.15] md:leading-[1.1]">
            Crafted for <br />
            <span className="italic text-gold font-light">Timeless Elegance</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-ivory/80 font-sans tracking-wide mb-10 max-w-xl mx-auto font-light leading-relaxed">
            Where tradition meets modern luxury. Discover pieces designed to be cherished for generations.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="hover-trigger relative overflow-hidden group bg-transparent border border-gold/50 text-gold px-8 py-4 md:px-10 md:py-4 uppercase tracking-[0.2em] text-xs md:text-sm font-medium transition-colors hover:text-charcoal hover:border-gold backdrop-blur-sm"
          >
            <span className="relative z-10">Explore Collection</span>
            <div className="absolute inset-0 bg-gold transform scale-y-0 origin-bottom transition-transform duration-500 ease-out group-hover:scale-y-100 z-0" />
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-ivory/50 text-[10px] uppercase tracking-[0.3em] mb-3">Discover</span>
        <div className="w-[1px] h-12 md:h-16 bg-ivory/20 overflow-hidden">
          <motion.div
            className="w-full h-1/2 bg-gold"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
