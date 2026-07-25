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
    image: "/images/cat-cleansers.jpg",
    productCount: 4,
  },
  {
    id: "serums",
    name: "Serums & Treatments",
    description: "Potent, targeted formulas that deliver active ingredients deep into the skin.",
    image: "/images/cat-serums.jpg",
    productCount: 4,
  },
  {
    id: "moisturizers",
    name: "Moisturizers",
    description: "From featherlight gel-creams to rich barrier balms — find your perfect hydration.",
    image: "/images/cat-moisturizers.jpg",
    productCount: 4,
  },
  {
    id: "masks",
    name: "Masks & Extras",
    description: "Weekly treatments, oils, and essentials that elevate your ritual.",
    image: "/images/cat-masks.jpg",
    productCount: 4,
  },
];
