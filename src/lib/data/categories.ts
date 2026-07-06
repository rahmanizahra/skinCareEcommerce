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
    image: "https://placehold.co/600x800/c8d6c0/5c7a5e?text=Cleansers",
    productCount: 4,
  },
  {
    id: "serums",
    name: "Serums & Treatments",
    description: "Potent, targeted formulas that deliver active ingredients deep into the skin.",
    image: "https://placehold.co/600x800/e6ede4/5c7a5e?text=Serums",
    productCount: 4,
  },
  {
    id: "moisturizers",
    name: "Moisturizers",
    description: "From featherlight gel-creams to rich barrier balms — find your perfect hydration.",
    image: "https://placehold.co/600x800/d9d0c0/5c7a5e?text=Moisturizers",
    productCount: 4,
  },
  {
    id: "masks",
    name: "Masks & Extras",
    description: "Weekly treatments, oils, and essentials that elevate your ritual.",
    image: "https://placehold.co/600x800/f2dcc0/5c7a5e?text=Masks",
    productCount: 4,
  },
];
