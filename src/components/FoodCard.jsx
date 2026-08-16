import { Plus, Minus, Flame, Check } from "lucide-react";
import { VegMark, Stars, healthTone } from "./Shared.jsx";

export default function FoodCard({ food, qty, onQty, inPlate, onTogglePlate }) {
  const tone = healthTone(food.health);
  const totalCal = Math.round(food.calories * qty);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-card transition hover:-translate-y-1 hover:shadow-lg">
      <div
        className="flex h-24 items-center justify-center text-4xl"
        style={{ background: `linear-gradient(150deg, ${food.from}, ${food.to})` }}
      >
        <span role="img" aria-label={food.name}>{food.emoji}</span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 px-5 pb-5 pt-4">
        <div className="flex items-center gap-2">
          <VegMark veg={food.veg} />
          <h3 className="flex-1 text-[17px] font-semibold">{food.name}</h3>
          <span
            className="rounded-full px-2 py-1"
            style={{ color: tone.fg, background: tone.bg }}
          >
            <Stars score={food.health} />
          </span>
        </div>

        <p className="text-[12.5px] text-inkSoft">{food.servingLabel}</p>
        <p className="text-[13.5px] italic text-inkSoft">{food.blurb}</p>

        <dl className="my-1 grid grid-cols-4 gap-1.5">
          {[["Cal", food.calories], ["Protein", `${food.protein}g`], ["Carbs", `${food.carbs}g`], ["Fat", `${food.fat}g`]].map(
            ([label, value]) => (
              <div key={label} className="rounded-lg bg-cream px-1 py-1.5 text-center">
                <dt className="text-[10px] uppercase tracking-wide text-inkSoft">{label}</dt>
                <dd className="mt-0.5 text-[13.5px] font-semibold">{value}</dd>
              </div>
            )
          )}
        </dl>

        <div className="mt-1 flex items-center justify-between">
          <div className="flex items-center gap-2.5 rounded-full bg-cream px-2.5 py-1.5 text-[13px]">
            <button
              aria-label={`Decrease ${food.name} quantity`}
              onClick={() => onQty(food.id, Math.max(1, qty - 1))}
              className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-line bg-card"
            >
              <Minus size={14} />
            </button>
            <span>
              {qty} <em className="not-italic text-inkSoft">{food.unit}{qty > 1 ? "s" : ""}</em>
            </span>
            <button
              aria-label={`Increase ${food.name} quantity`}
              onClick={() => onQty(food.id, Math.min(6, qty + 1))}
              className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-line bg-card"
            >
              <Plus size={14} />
            </button>
          </div>
          <div className="flex items-center gap-1 text-[13.5px] text-coralInk">
            <Flame size={14} />
            <strong>{totalCal}</strong> kcal
          </div>
        </div>

        <button
          onClick={() => onTogglePlate(food.id)}
          className={
            "mt-1.5 flex items-center justify-center gap-1.5 rounded-full border py-2.5 text-[13.5px] font-semibold transition " +
            (inPlate
              ? "border-coral bg-coral text-white"
              : "border-coral text-coralInk hover:bg-coral/10")
          }
        >
          {inPlate ? (
            <>
              <Check size={15} /> On your plate
            </>
          ) : (
            <>
              <Plus size={15} /> Add to plate
            </>
          )}
        </button>
      </div>
    </article>
  );
}
