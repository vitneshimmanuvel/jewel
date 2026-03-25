export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Lumière Diamond Ring",
    price: 4500,
    image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&q=80&w=800",
    description: "A brilliant-cut center diamond surrounded by a halo of pavé diamonds, set in 18k white gold.",
    category: "Bridal"
  },
  {
    id: "p2",
    name: "Éternité Gold Necklace",
    price: 2800,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800",
    description: "An elegant interlocking circle design symbolizing eternal love, crafted in 18k yellow gold.",
    category: "Everyday"
  },
  {
    id: "p3",
    name: "Saphir Bleu Earrings",
    price: 6200,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    description: "Deep blue Ceylon sapphires framed by brilliant diamonds in a classic drop design.",
    category: "High Jewellery"
  },
  {
    id: "p4",
    name: "Aura Tennis Bracelet",
    price: 8900,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
    description: "A continuous line of perfectly matched, ethically sourced diamonds set in platinum.",
    category: "Classics"
  },
  {
    id: "p5",
    name: "Soleil Gold Bangle",
    price: 3200,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
    description: "A minimalist solid 18k gold bangle that catches the light from every angle.",
    category: "Everyday"
  },
  {
    id: "p6",
    name: "Royal Emerald Ring",
    price: 12500,
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800",
    description: "A breathtaking 3-carat Colombian emerald flanked by trapezoid diamonds.",
    category: "High Jewellery"
  },
  {
    id: "p7",
    name: "Pearl Drop Earrings",
    price: 1800,
    image: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&q=80&w=800",
    description: "Lustrous South Sea pearls suspended from diamond-studded platinum hooks.",
    category: "Bridal"
  },
  {
    id: "p8",
    name: "Classic Diamond Studs",
    price: 5400,
    image: "https://images.unsplash.com/photo-1572307480813-ceb0e59d8325?auto=format&fit=crop&q=80&w=800",
    description: "Perfectly matched 2-carat total weight round brilliant diamonds in a 4-prong setting.",
    category: "Classics"
  }
];
