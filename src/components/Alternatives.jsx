import { ArrowRight } from "lucide-react";
import { ALTERNATIVES } from "../data/foods.js";

export default function Alternatives() {
  return (
    <section id="alternatives" className="bg-creamDeep px-6 py-20">
      <div className="mx-auto mb-10 max-w-xl text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-coralInk">Small swaps</p>
        <h2 className="font-display text-[clamp(28px,4vw,38px)] font-semibold">Healthier alternatives</h2>
        <p className="mt-3 text-[15.5px] text-inkSoft">
          Same craving, a lighter version. No dish is off-limits, some just have a gentler twin.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2">
        {ALTERNATIVES.map((a) => {
          const diff = a.fromKcal - a.toKcal;
          return (
            <div key={a.from} className="rounded-2xl border border-line bg-card p-5">
              <div className="mb-2.5 flex items-center gap-2.5 text-[15px] font-semibold">
                <span className="text-inkSoft line-through decoration-line">{a.from}</span>
                <ArrowRight size={16} className="shrink-0 text-coral" />
                <span className="text-green">{a.to}</span>
              </div>
              <div className="mb-2.5 flex items-center justify-between text-[13px] text-inkSoft">
                <span>{a.fromKcal} kcal</span>
                <span className={diff >= 0 ? "font-semibold text-green" : "font-semibold text-inkSoft"}>
                  {diff > 0 ? `−${diff} kcal` : diff < 0 ? `+${Math.abs(diff)} kcal` : "same kcal"}
                </span>
                <span>{a.toKcal} kcal</span>
              </div>
              <p className="text-[13px] text-inkSoft">{a.note}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
