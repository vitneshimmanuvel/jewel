import { Hero } from "@/components/Hero";
import { Collections } from "@/components/Collections";
import { Signature } from "@/components/Signature";
import { Products } from "@/components/Products";
import { Craftsmanship } from "@/components/Craftsmanship";
import { Testimonials } from "@/components/Testimonials";

export function Home() {
  return (
    <main>
      <Hero />
      <Collections />
      <Signature />
      <Products />
      <Craftsmanship />
      <Testimonials />
    </main>
  );
}
