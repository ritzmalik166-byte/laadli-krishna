/** A real mor pankh (peacock feather) photograph, used as decor. */
export default function Feather({ className, flip }: { seed?: number; className?: string; flip?: boolean }) {
  return (
    <span className={`feather ${className ?? ""}`} aria-hidden>
      <img src="/brand/mor-pankh.webp" alt="" width={694} height={900} decoding="async" style={flip ? { transform: "scaleX(-1)" } : undefined} />
    </span>
  );
}
