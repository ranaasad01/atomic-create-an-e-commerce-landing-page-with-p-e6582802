import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
  size?: "sm" | "md";
}

function getStarClass(star: number, rating: number): string {
  const filled = star <= Math.floor(rating);
  const partial = !filled && star === Math.ceil(rating) && rating % 1 !== 0;
  if (filled) return "text-amber-400 fill-amber-400";
  if (partial) return "text-amber-400 fill-amber-200";
  return "text-gray-300 fill-gray-100";
}

export default function StarRating({ rating, reviewCount, size = "sm" }: StarRatingProps) {
  const starSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className={starSize + " " + getStarClass(star, rating)} />
        ))}
      </div>
      <span className="text-xs text-gray-500 font-medium">
        {rating.toFixed(1)}
        {reviewCount !== undefined && (
          <span className="text-gray-400"> ({reviewCount.toLocaleString()})</span>
        )}
      </span>
    </div>
  );
}
