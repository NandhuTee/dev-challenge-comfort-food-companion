import { useCallback, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Foods from "./components/Foods.jsx";
import Calculator from "./components/Calculator.jsx";
import Compare from "./components/Compare.jsx";
import Alternatives from "./components/Alternatives.jsx";
import Plate from "./components/Plate.jsx";
import Tips from "./components/Tips.jsx";
import Faq from "./components/Faq.jsx";
import Footer from "./components/Footer.jsx";
import ScrollTop from "./components/ScrollTop.jsx";

// quantities and plateIds live up here because both Foods and Plate need
// to read/write the same state - a food card's stepper should be the same
// number whether you're looking at it in the grid or in the plate list.
export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [quantities, setQuantities] = useState({});
  const [plateIds, setPlateIds] = useState({});

  const setQty = useCallback((id, val) => {
    setQuantities((q) => ({ ...q, [id]: val }));
  }, []);

  const togglePlate = useCallback((id) => {
    setPlateIds((p) => {
      const next = { ...p };
      if (next[id]) delete next[id];
      else next[id] = true;
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header searchTerm={searchTerm} onSearch={setSearchTerm} />
      <main>
        <Hero />
        <About />
        <Foods
          searchTerm={searchTerm}
          quantities={quantities}
          setQty={setQty}
          plateIds={plateIds}
          togglePlate={togglePlate}
        />
        <Calculator quantities={quantities} />
        <Compare />
        <Alternatives />
        <Plate
          plateIds={plateIds}
          quantities={quantities}
          togglePlate={togglePlate}
          setQty={setQty}
        />
        <Tips />
        <Faq />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  );
}
