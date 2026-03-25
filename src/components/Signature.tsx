import { motion } from "motion/react";

export function Signature() {
  return (
    <section id="signature" className="py-20 md:py-32 bg-charcoal text-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[50vh] md:h-[80vh] w-full order-2 lg:order-1"
          >
            <div className="absolute inset-0 bg-gold/10 transform -translate-x-3 translate-y-3 md:-translate-x-4 md:translate-y-4 transition-transform duration-700 hover:translate-x-0 hover:translate-y-0" />
            <img
              src="https://images.unsplash.com/photo-1572307480813-ceb0e59d8325?auto=format&fit=crop&q=80&w=1000"
              alt="Signature High Jewellery"
              className="w-full h-full object-cover object-center relative z-10"
              referrerPolicy="no-referrer"
            />
            {/* Glassmorphism overlay accent */}
            <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-20 glass p-5 md:p-6 max-w-[180px] md:max-w-[200px]">
              <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-gold mb-2">The Signature</p>
              <p className="font-serif text-sm md:text-base italic font-light">A masterpiece of light and form.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center order-1 lg:order-2"
          >
            <h2 className="text-xs md:text-sm uppercase tracking-[0.3em] text-gold mb-4 md:mb-6 font-sans font-medium">
              High Jewellery
            </h2>
            <h3 className="text-4xl sm:text-5xl md:text-6xl font-serif mb-6 md:mb-8 leading-[1.1] font-light">
              Designed to be <br />
              <span className="italic text-gold">remembered.</span>
            </h3>
            <p className="text-ivory/70 font-sans font-light leading-relaxed mb-8 md:mb-10 max-w-md text-base md:text-lg">
              Our master artisans dedicate hundreds of hours to perfect each curve, setting, and polish. The result is not just jewellery, but wearable art that transcends time.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="hover-trigger relative overflow-hidden group bg-gold text-charcoal px-8 py-4 uppercase tracking-[0.2em] text-xs md:text-sm font-medium transition-colors w-max"
            >
              <span className="relative z-10">View The Masterpieces</span>
              <div className="absolute inset-0 bg-ivory transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100 z-0" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
