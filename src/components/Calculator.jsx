import { useState } from "react";
import { FOODS } from "../data/foods.js";

export default function Calculator({ quantities }) {
  const [demoId, setDemoId] = useState("pizza");
  const demo = FOODS.find((f) => f.id === demoId);
  const qty = quantities[demoId] ?? 1;

  return (
    <section id="calculator" className="bg-creamDeep px-6 py-20">
      <div className="mx-auto mb-10 max-w-xl text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-coralInk">Do the math</p>
        <h2 className="font-display text-[clamp(28px,4vw,38px)] font-semibold">
          Calories & quantity calculator
        </h2>
        <p className="mt-3 text-[15.5px] text-inkSoft">
          Every food card above has its own dial, this is the same mechanic zoomed in.
          One slice of pizza and three slices are different meals.
        </p>
      </div>

      <div className="mx-auto grid max-w-4xl gap-6 rounded-[22px] border border-line bg-card p-6 sm:grid-cols-[1.1fr_1fr] sm:items-center">
        <div className="flex flex-wrap gap-2">
          {FOODS.map((f) => (
            <button
              key={f.id}
              onClick={() => setDemoId(f.id)}
              className={
                "flex items-center gap-1.5 rounded-full border px-3 py-2 text-[13px] transition " +
                (demoId === f.id
                  ? "border-coral bg-coral text-white"
                  : "border-line bg-cream text-ink hover:bg-creamDeep")
              }
            >
              <span aria-hidden="true">{f.emoji}</span> {f.name}
            </button>
          ))}
        </div>

        <div className="text-center">
          <p className="text-[14px] text-inkSoft">
            {qty} × {demo.name} ({demo.unit}{qty > 1 ? "s" : ""})
          </p>
          <p className="font-display my-1.5 text-[46px] font-semibold text-coralInk">
            {Math.round(demo.calories * qty)} <span className="text-[18px] font-normal text-inkSoft">kcal</span>
          </p>
          <div className="flex justify-center gap-5">
            {[["Protein", demo.protein], ["Carbs", demo.carbs], ["Fat", demo.fat]].map(([label, val]) => (
              <div key={label} className="flex flex-col items-center text-[12px] text-inkSoft">
                <span>{label}</span>
                <strong className="text-[15px] text-ink">{Math.round(val * qty)}g</strong>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[12.5px] text-inkSoft">
            Adjust the quantity on the {demo.name} card above, this readout follows it.
          </p>
        </div>
      </div>
    </section>
  );
}
