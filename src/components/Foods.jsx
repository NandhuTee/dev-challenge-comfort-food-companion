import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import FoodCard from "./FoodCard.jsx";
import { FOODS } from "../data/foods.js";

export default function Foods({ searchTerm, quantities, setQty, plateIds, togglePlate }) {
  const [vegFilter, setVegFilter] = useState("all");
  const [maxCalories, setMaxCalories] = useState(600);

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return FOODS.filter((f) => {
      const matchesSearch = f.name.toLowerCase().includes(term);
      const matchesVeg = vegFilter === "all" || (vegFilter === "veg" ? f.veg : !f.veg);
      const matchesCal = f.calories <= maxCalories;
      return matchesSearch && matchesVeg && matchesCal;
    });
  }, [searchTerm, vegFilter, maxCalories]);

  return (
    <section id="foods" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto mb-10 max-w-xl text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-coralInk">The lineup</p>
        <h2 className="font-display text-[clamp(28px,4vw,38px)] font-semibold">Popular comfort foods</h2>
        <p className="mt-3 text-[15.5px] text-inkSoft">
          Ten dishes people reach for on their best and worst days, with real numbers
          behind each one and a quantity dial to see how it scales.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-card px-5 py-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by diet">
          {[
            ["all", "All"],
            ["veg", "Vegetarian"],
            ["nonveg", "Non-vegetarian"],
          ].map(([value, label]) => (
            <button
              key={value}
              onClick={() => setVegFilter(value)}
              className={
                "rounded-full border px-3.5 py-1.5 text-[13px] transition " +
                (vegFilter === value
                  ? "border-coral bg-coral text-white"
                  : "border-line bg-cream text-inkSoft hover:bg-creamDeep")
              }
            >
              {label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2.5 text-[13px] text-inkSoft">
          <span>
            Up to <strong className="text-ink">{maxCalories}</strong> kcal
          </span>
          <input
            type="range"
            min={150}
            max={600}
            step={10}
            value={maxCalories}
            onChange={(e) => setMaxCalories(Number(e.target.value))}
            style={{ accentColor: "#D9622B" }}
            aria-label="Maximum calories"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line bg-card px-6 py-10 text-center text-inkSoft">
          Nothing matches those filters yet, try widening the calorie range or clearing the search.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
            >
              <FoodCard
                food={f}
                qty={quantities[f.id] ?? 1}
                onQty={setQty}
                inPlate={!!plateIds[f.id]}
                onTogglePlate={togglePlate}
              />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
