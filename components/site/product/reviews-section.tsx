import { Star } from "lucide-react";
import { ReviewForm } from "@/components/site/product/review-form";
import { getApprovedReviewsByProduct } from "@/lib/data/reviews";
import { formatDate } from "@/lib/format";

export async function ReviewsSection({ productId }: { productId: string }) {
  const reviews = await getApprovedReviewsByProduct(productId);

  return (
    <section className="mt-16">
      <h2 className="text-xl font-semibold tracking-tight">Reseñas de clientes</h2>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-4 order-2 lg:order-1">
          {reviews.length === 0 ? (
            <p className="text-sm text-muted-foreground">Todavía no hay reseñas para este producto.</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="rounded-xl border border-border/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">{review.autorNombre}</span>
                  <span className="text-xs text-muted-foreground">{formatDate(review.createdAt)}</span>
                </div>
                <div className="mt-1 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={i < review.puntuacion ? "size-3.5 fill-amber-400 text-amber-400" : "size-3.5 text-muted-foreground/30"}
                    />
                  ))}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{review.comentario}</p>
              </div>
            ))
          )}
        </div>

        <div className="order-1 lg:order-2">
          <ReviewForm productId={productId} />
        </div>
      </div>
    </section>
  );
}
