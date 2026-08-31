import { GoogleReviews } from "@/components/GoogleReviews";
import { googleReviews } from "@/lib/reviews";

export function GoogleReviewsSection() {
  return (
    <>
      <div className="sr-only">
        <h2>Customer reviews</h2>
        <ul>
          {googleReviews.map((review) => (
            <li key={review.id}>
              <blockquote>
                <p>{review.text}</p>
                <footer>
                  {review.name} — {review.rating} out of 5 stars
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
      <GoogleReviews />
    </>
  );
}
