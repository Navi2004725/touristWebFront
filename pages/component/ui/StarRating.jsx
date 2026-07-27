export default function StarRating({ rating, max = 5, size = "md" }) {
  const sizeClass = size === "sm" ? "text-sm" : size === "lg" ? "text-xl" : "text-base";
  const filled = Math.floor(rating || 0);
  const empty = max - filled;

  return (
    <span className={`inline-flex items-center gap-0.5 text-amber-400 ${sizeClass}`} aria-label={`Rating: ${rating} out of ${max}`}>
      {"★".repeat(filled)}
      <span className="text-slate-300">{"★".repeat(empty)}</span>
      {rating > 0 && <span className="text-slate-500 text-xs ml-1 font-medium">({rating})</span>}
    </span>
  );
}
