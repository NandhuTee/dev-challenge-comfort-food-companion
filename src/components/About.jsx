import { motion } from "framer-motion";
import { Heart, Users, Clock, Globe2 } from "lucide-react";

const POINTS = [
  {
    icon: Heart,
    title: "It's emotional first",
    body: "Comfort food is food tied to memory and feeling. It soothes before it satisfies.",
  },
  {
    icon: Users,
    title: "It's often shared",
    body: "Recipes get passed between generations, and the dish becomes a way of belonging.",
  },
  {
    icon: Clock,
    title: "It's about a moment",
    body: "The same dish that's a treat on Sunday can be fuel on a Tuesday. Context matters.",
  },
  {
    icon: Globe2,
    title: "It's culturally specific",
    body: "Ramen, biryani, and pancakes all do the same emotional job in different kitchens.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-creamDeep px-6 py-20">
      <div className="mx-auto mb-10 max-w-xl text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-coralInk">
          The basics
        </p>
        <h2 className="font-display text-[clamp(28px,4vw,38px)] font-semibold">
          What is comfort food, really?
        </h2>
        <p className="mt-3 text-[15.5px] text-inkSoft">
          It's any dish that makes you feel a little better, usually tied to nostalgia,
          culture, or a plain craving. Not a food group so much as a feeling, and one
          that deserves respect rather than restriction.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {POINTS.map((point, i) => (
          <motion.div
            key={point.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-2xl border border-line bg-card p-5 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <point.icon size={20} className="mb-2 text-coral" />
            <h3 className="mb-1 text-[16.5px] font-semibold">{point.title}</h3>
            <p className="text-sm text-inkSoft">{point.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
