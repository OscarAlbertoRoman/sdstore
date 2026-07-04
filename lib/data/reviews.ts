import { readCollection, writeCollection } from "@/lib/storage";
import type { Review } from "@/lib/types";

const COLLECTION = "reviews";

export async function getAllReviews(): Promise<Review[]> {
  return readCollection<Review[]>(COLLECTION, []);
}

export async function getApprovedReviewsByProduct(productId: string): Promise<Review[]> {
  const reviews = await getAllReviews();
  return reviews.filter((r) => r.productId === productId && r.aprobado);
}

export async function getAverageRating(productId: string): Promise<number> {
  const reviews = await getApprovedReviewsByProduct(productId);
  if (reviews.length === 0) return 0;
  const suma = reviews.reduce((acc, r) => acc + r.puntuacion, 0);
  return Math.round((suma / reviews.length) * 10) / 10;
}

export async function createReview(review: Review): Promise<void> {
  const reviews = await getAllReviews();
  reviews.push(review);
  await writeCollection(COLLECTION, reviews);
}

export async function moderateReview(id: string, aprobado: boolean): Promise<void> {
  const reviews = await getAllReviews();
  const review = reviews.find((r) => r.id === id);
  if (!review) return;
  review.aprobado = aprobado;
  await writeCollection(COLLECTION, reviews);
}
