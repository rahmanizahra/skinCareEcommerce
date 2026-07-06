import { categories } from "@/lib/data";
import { delay } from "@/lib/utils";
import type { CategoryData } from "@/lib/data/categories";

export async function getCategories(): Promise<CategoryData[]> {
  await delay(200);
  return categories;
}
