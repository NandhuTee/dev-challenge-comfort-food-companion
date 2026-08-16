import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FAQS } from "../data/foods.js";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto mb-10 max-w-xl text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-coralInk">Common questions</p>
        <h2 className="font-display text-[clamp(28px,4vw,38px)] font-semibold">Frequently asked questions</h2>
      </div>

      <div className="mx-auto flex max-w-2xl flex-col gap-2.5">
        {FAQS.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={item.q} className="overflow-hidden rounded-2xl border border-line bg-card">
              <button
                onClick={() => setOpenIndex(open ? -1 : i)}
                aria-expanded={open}
                aria-controls={`faq-panel-${i}`}
                className="flex w-full items-center justify-between gap-3 px-[18px] py-4 text-left text-[15px] font-semibold"
              >
                {item.q}
                {open ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
              </button>
              <div
                id={`faq-panel-${i}`}
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: open ? "220px" : "0px" }}
              >
                <p className="px-[18px] pb-4 text-[14px] text-inkSoft">{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
