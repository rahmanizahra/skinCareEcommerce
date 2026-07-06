import { reviews } from "@/lib/data";
import { delay } from "@/lib/utils";
import type { Review } from "@/types";

export async function getReviews(productId: string): Promise<Review[]> {
  await delay(300);
  return reviews
    .filter((r) => r.productId === productId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
