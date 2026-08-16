import { Instagram, Twitter, Facebook, Info } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink px-6 pb-6 pt-14 text-cream">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 border-b border-white/10 pb-8 sm:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍲</span>
            <span className="font-display text-[17px] font-semibold text-cream">Comfort Food Companion</span>
          </div>
          <p className="mt-1 text-[13.5px] text-cream/65">
            A warm, judgment-free look at the food you already love.
          </p>
        </div>

        <div>
          <h4 className="mb-2.5 text-[13px] uppercase tracking-wide text-cream/85">About</h4>
          <p className="text-[13.5px] text-cream/65">
            Built for the Comfort Food frontend challenge, celebrating food first, data second.
          </p>
        </div>

        <div>
          <h4 className="mb-2.5 text-[13px] uppercase tracking-wide text-cream/85">Contact</h4>
          <p className="text-[13.5px] text-cream/65">hello@comfortfoodcompanion.example</p>
        </div>

        <div>
          <h4 className="mb-2.5 text-[13px] uppercase tracking-wide text-cream/85">Follow</h4>
          <div className="flex gap-2.5">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#top"
                onClick={(e) => e.preventDefault()}
                aria-label={Icon.displayName || "social link"}
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/20 hover:bg-white/10"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-5 flex max-w-6xl items-start gap-2.5 text-cream/55">
        <Info size={14} className="mt-0.5 shrink-0" />
        <p className="text-[12px]">
          Nutrition figures throughout this page are illustrative estimates for a standard
          serving and will vary by recipe, brand, and portion. This page is educational and
          isn't a substitute for advice from a registered dietitian or doctor.
        </p>
      </div>
    </footer>
  );
}
