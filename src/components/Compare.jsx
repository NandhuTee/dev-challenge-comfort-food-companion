import { useMemo, useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { FOODS } from "../data/foods.js";
import { VegMark, Stars, healthTone } from "./Shared.jsx";

export default function Compare() {
  const [sortKey, setSortKey] = useState("calories");
  const [sortDir, setSortDir] = useState("asc");

  const sorted = useMemo(() => {
    const copy = [...FOODS];
    copy.sort((a, b) => {
      const va = sortKey === "health" ? a.health : a.calories;
      const vb = sortKey === "health" ? b.health : b.calories;
      return sortDir === "asc" ? va - vb : vb - va;
    });
    return copy;
  }, [sortKey, sortDir]);

  function handleSort(key) {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  function SortHeader({ label, sortKeyName }) {
    const active = sortKey === sortKeyName;
    return (
      <th className="px-4 py-3 text-left text-[11.5px] uppercase tracking-wide text-inkSoft">
        <button
          onClick={() => handleSort(sortKeyName)}
          aria-pressed={active}
          className="flex items-center gap-1 hover:text-ink"
        >
          {label}
          {active ? (sortDir === "asc" ? <ChevronUp size={13} /> : <ChevronDown size={13} />) : null}
        </button>
      </th>
    );
  }

  return (
    <section id="compare" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto mb-10 max-w-xl text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-coralInk">Side by side</p>
        <h2 className="font-display text-[clamp(28px,4vw,38px)] font-semibold">Nutrition comparison</h2>
        <p className="mt-3 text-[15.5px] text-inkSoft">
          Sort by calories or health score to see how each dish stacks up.
        </p>
      </div>

      <div className="overflow-x-auto rounded-[18px] border border-line bg-card">
        <table className="w-full min-w-[640px] border-collapse text-[13.5px]">
          <thead>
            <tr>
              <th className="px-4 py-3 text-left text-[11.5px] uppercase tracking-wide text-inkSoft">Food</th>
              <th className="px-4 py-3 text-left text-[11.5px] uppercase tracking-wide text-inkSoft">Serving</th>
              <SortHeader label="Calories" sortKeyName="calories" />
              <th className="px-4 py-3 text-left text-[11.5px] uppercase tracking-wide text-inkSoft">Protein</th>
              <th className="px-4 py-3 text-left text-[11.5px] uppercase tracking-wide text-inkSoft">Carbs</th>
              <th className="px-4 py-3 text-left text-[11.5px] uppercase tracking-wide text-inkSoft">Fat</th>
              <SortHeader label="Health score" sortKeyName="health" />
            </tr>
          </thead>
          <tbody>
            {sorted.map((f) => {
              const tone = healthTone(f.health);
              return (
                <tr key={f.id} className="border-t border-line hover:bg-cream">
                  <td className="flex items-center gap-2 whitespace-nowrap px-4 py-3.5 font-semibold">
                    <span aria-hidden="true">{f.emoji}</span> {f.name} <VegMark veg={f.veg} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">{f.servingLabel}</td>
                  <td className="whitespace-nowrap px-4 py-3.5">{f.calories} kcal</td>
                  <td className="whitespace-nowrap px-4 py-3.5">{f.protein}g</td>
                  <td className="whitespace-nowrap px-4 py-3.5">{f.carbs}g</td>
                  <td className="whitespace-nowrap px-4 py-3.5">{f.fat}g</td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className="rounded-full px-2 py-1" style={{ color: tone.fg, background: tone.bg }}>
                      <Stars score={f.health} />
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
