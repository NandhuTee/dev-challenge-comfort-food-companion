import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// just picking 8 that felt right for the ring - full list with real
// nutrition data shows up in the Foods section once that's built
const ORBIT_ITEMS = [
  { emoji: "🍕", from: "#e0672b", to: "#c2451c" },
  { emoji: "🍔", from: "#d99a3f", to: "#a5641c" },
  { emoji: "🍜", from: "#d9491f", to: "#992f11" },
  { emoji: "🍛", from: "#c97a1e", to: "#8f5313" },
  { emoji: "🥣", from: "#6f9a4a", to: "#4a7030" },
  { emoji: "🍲", from: "#d9a839", to: "#a5791d" },
  { emoji: "🥞", from: "#d9a24f", to: "#a5721f" },
  { emoji: "🍨", from: "#c96f8f", to: "#95395c" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pb-24 pt-20 text-center">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(217,98,43,0.16), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mx-auto max-w-xl"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[2px] text-coralInk">
          Eat what you love. Understand what it does.
        </p>
        <h1 className="font-display text-[clamp(38px,7vw,64px)] font-semibold leading-[1.05] tracking-tight">
          Comfort Food
          <br />
          <span className="italic text-coral">Companion</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[17px] text-inkSoft">
          Enjoy your favorite comfort foods while learning about calories, nutrition,
          and healthier choices. No guilt, no dieting, just information.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => scrollToId("foods")}
            className="flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(217,98,43,0.35)] transition hover:-translate-y-0.5"
          >
            Explore Foods <ArrowRight size={16} />
          </button>
          <button
            onClick={() => scrollToId("plate")}
            className="rounded-full border border-line px-6 py-3 text-[15px] font-semibold hover:bg-card"
          >
            Build my plate
          </button>
        </div>
      </motion.div>

      {/* floating ring of food icons - purely decorative, hidden on small
          screens because it just looks cramped there */}
      <div
        className="relative mx-auto mt-12 hidden h-0 max-w-lg sm:block"
        aria-hidden="true"
      >
        {ORBIT_ITEMS.map((item, i) => {
          const angle = (360 / ORBIT_ITEMS.length) * i;
          return (
            <motion.span
              key={i}
              className="absolute left-1/2 top-0 flex h-11 w-11 -ml-[22px] items-center justify-center rounded-full text-xl shadow-lg"
              style={{
                background: `linear-gradient(145deg, ${item.from}, ${item.to})`,
                transform: `rotate(${angle}deg) translate(190px) rotate(${-angle}deg)`,
              }}
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.35,
              }}
            >
              {item.emoji}
            </motion.span>
          );
        })}
      </div>
    </section>
  );
}
