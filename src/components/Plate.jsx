import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { FOODS } from "../data/foods.js";

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Plate({ plateIds, quantities, togglePlate, setQty }) {
  const items = FOODS.filter((f) => plateIds[f.id]);

  const totals = items.reduce(
    (acc, f) => {
      const q = quantities[f.id] ?? 1;
      acc.calories += f.calories * q;
      acc.protein += f.protein * q;
      acc.carbs += f.carbs * q;
      acc.fat += f.fat * q;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return (
    <section id="plate" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto mb-10 max-w-xl text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-coralInk">Put it together</p>
        <h2 className="font-display text-[clamp(28px,4vw,38px)] font-semibold">Build your plate</h2>
        <p className="mt-3 text-[15.5px] text-inkSoft">
          Add foods from the lineup above, watch them land on the plate below,
          and see your totals update as you go.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[340px_1fr]">
        {/* the plate itself - items get pinned around the rim in a rough circle */}
        <div className="flex justify-center">
          <div className="relative h-[260px] w-[260px]" role="img" aria-label={`Plate with ${items.length} items`}>
            <div
              className="absolute inset-0 rounded-full border border-line"
              style={{
                background: "radial-gradient(circle at 35% 30%, #FFFCF6, #F3E6D2)",
                boxShadow: "0 18px 30px rgba(60,40,20,0.12), inset 0 0 0 14px #FBF3E6",
              }}
            />
            <div
              className="absolute inset-[30px] rounded-full bg-cream"
              style={{ boxShadow: "inset 0 4px 10px rgba(60,40,20,0.1)" }}
            >
              {items.length === 0 && (
                <p className="absolute left-1/2 top-1/2 w-[120px] -translate-x-1/2 -translate-y-1/2 text-center text-[12.5px] text-inkSoft">
                  Your plate is empty
                </p>
              )}
              <AnimatePresence>
                {items.map((f, i) => {
                  const angle = (360 / Math.max(items.length, 1)) * i;
                  const radius =
                    items.length <= 1 ? 0 : Math.min(78, 38 + items.length * 5);
                  return (
                    // outer span owns the circular position - this transform must
                    // stay untouched by framer motion, which is why the animated
                    // bit is a separate nested element below
                    <span
                      key={f.id}
                      className="absolute left-1/2 top-1/2 h-11 w-11"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translate(${radius}px) rotate(${-angle}deg)`,
                      }}
                    >
                      <motion.span
                        initial={{ opacity: 0, scale: 0.3 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.3 }}
                        transition={{ duration: 0.3 }}
                        className="flex h-11 w-11 items-center justify-center rounded-full text-[19px] shadow-md"
                        style={{ background: `linear-gradient(150deg, ${f.from}, ${f.to})` }}
                        title={f.name}
                      >
                        {f.emoji}
                      </motion.span>
                    </span>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* running list + totals */}
        <div>
          {items.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line bg-card px-6 py-10 text-center text-inkSoft">
              Nothing here yet. Head up to{" "}
              <button
                onClick={() => scrollToId("foods")}
                className="font-semibold text-coralInk underline"
              >
                Popular Comfort Foods
              </button>{" "}
              and add a dish or two.
            </p>
          ) : (
            <>
              <ul className="mb-5 flex flex-col gap-2.5">
                {items.map((f) => (
                  <li
                    key={f.id}
                    className="flex items-center gap-2.5 rounded-2xl border border-line bg-card px-3.5 py-2.5"
                  >
                    <span className="text-lg" aria-hidden="true">{f.emoji}</span>
                    <span className="flex-1 text-[14px] font-semibold">{f.name}</span>
                    <div className="flex items-center gap-1.5 rounded-full bg-cream px-2 py-1 text-[13px]">
                      <button
                        aria-label={`Decrease ${f.name}`}
                        onClick={() => setQty(f.id, Math.max(1, (quantities[f.id] ?? 1) - 1))}
                        className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-line bg-card"
                      >
                        <Minus size={12} />
                      </button>
                      <span>{quantities[f.id] ?? 1}</span>
                      <button
                        aria-label={`Increase ${f.name}`}
                        onClick={() => setQty(f.id, Math.min(6, (quantities[f.id] ?? 1) + 1))}
                        className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-line bg-card"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <button
                      onClick={() => togglePlate(f.id)}
                      aria-label={`Remove ${f.name} from plate`}
                      className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-cream text-inkSoft hover:bg-coral/15 hover:text-coralInk"
                    >
                      <X size={14} />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-line bg-card p-4 sm:grid-cols-5">
                {[
                  ["Items", items.length],
                  ["Calories", Math.round(totals.calories)],
                  ["Protein", `${Math.round(totals.protein)}g`],
                  ["Carbs", `${Math.round(totals.carbs)}g`],
                  ["Fat", `${Math.round(totals.fat)}g`],
                ].map(([label, value]) => (
                  <div key={label} className="text-center">
                    <span className="block text-[11px] uppercase tracking-wide text-inkSoft">{label}</span>
                    <strong className="font-display text-[18px]">{value}</strong>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
