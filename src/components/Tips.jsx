import { UtensilsCrossed, Leaf, Droplet, Heart, ShieldCheck } from "lucide-react";
import { TIPS } from "../data/foods.js";

// mapping icons here instead of storing components in the data file -
// keeps data/foods.js plain JS data, no JSX imports mixed in
const ICONS = [UtensilsCrossed, Leaf, Droplet, Heart, ShieldCheck];

export default function Tips() {
  return (
    <section id="tips" className="bg-creamDeep px-6 py-20">
      <div className="mx-auto mb-10 max-w-xl text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-coralInk">Keep it sustainable</p>
        <h2 className="font-display text-[clamp(28px,4vw,38px)] font-semibold">Healthy eating tips</h2>
        <p className="mt-3 text-[15.5px] text-inkSoft">None of these ask you to give anything up.</p>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-5">
        {TIPS.map((tip, i) => {
          const Icon = ICONS[i];
          return (
            <div
              key={tip.title}
              className="rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-1"
            >
              <Icon size={19} className="mb-2 text-green" />
              <h3 className="mb-1 text-[15px] font-semibold">{tip.title}</h3>
              <p className="text-[13.5px] text-inkSoft">{tip.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
