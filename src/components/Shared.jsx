import { Star } from "lucide-react";

// the little green/maroon square you see on Indian packaging -
// felt wrong to leave it out given half the list is Indian food
export function VegMark({ veg }) {
  const color = veg ? "#3F6B2A" : "#8a3524";
  return (
    <span
      role="img"
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      title={veg ? "Vegetarian" : "Non-vegetarian"}
      className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[2px] border-[1.5px]"
      style={{ borderColor: color }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
    </span>
  );
}

export function Stars({ score }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={13}
          strokeWidth={2}
          fill={n <= score ? "currentColor" : "none"}
          style={{ color: n <= score ? "currentColor" : "#E7D8C1" }}
        />
      ))}
    </span>
  );
}

// used anywhere we show a health score - card badges and the table both
// want the same three-tier color logic, so it lives here once
export function healthTone(score) {
  if (score >= 4) return { fg: "#3F6B2A", bg: "#E3EED6" };
  if (score >= 3) return { fg: "#8F6A16", bg: "#FBEFC9" };
  return { fg: "#B23C13", bg: "#FBE3D6" };
}
