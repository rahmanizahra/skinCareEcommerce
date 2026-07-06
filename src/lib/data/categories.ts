import type { ProductCategory } from "@/types";

export interface CategoryData {
  id: ProductCategory;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: CategoryData[] = [
  {
    id: "cleansers",
    name: "Cleansers",
    description: "Begin your ritual with gentle, effective cleansers that respect your skin's natural barrier.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&q=80",
    productCount: 4,
  },
  {
    id: "serums",
    name: "Serums & Treatments",
    description: "Potent, targeted formulas that deliver active ingredients deep into the skin.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",
    productCount: 4,
  },
  {
    id: "moisturizers",
    name: "Moisturizers",
    description: "From featherlight gel-creams to rich barrier balms — find your perfect hydration.",
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e39?w=600&q=80",
    productCount: 4,
  },
  {
    id: "masks",
    name: "Masks & Extras",
    description: "Weekly treatments, oils, and essentials that elevate your ritual.",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600&q=80",
    productCount: 4,
  },
];
