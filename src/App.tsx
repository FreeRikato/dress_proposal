import "./App.css";
import { useCallback, useEffect, useMemo, useState } from "react";
import Slide1 from "./components/Slide1";
import DressSlide from "./components/DressSlide";
import SelectionSlide from "./components/SelectionSlide";
import { dresses } from "./data/dresses";

function App() {
  const [slideIndex, setSlideIndex] = useState<number>(0); // 0..6
  const [selected, setSelected] = useState<number[]>([]);
  // Minimal transition state
  const [isEntering, setIsEntering] = useState<boolean>(true);
  const transitionKey = slideIndex; // key-based remount for transitions

  useEffect(() => {
    setIsEntering(true);
    const t = setTimeout(() => setIsEntering(false), 200); // 150–250ms window
    return () => clearTimeout(t);
  }, [transitionKey]);

  const canSubmit = useMemo(() => selected.length === 3, [selected.length]);

  const toggle = useCallback((id: number) => {
    setSelected((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 3) {
        return prev; // enforce max 3
      }
      return [...prev, id];
    });
  }, []);

  const content = useMemo(() => {
    // Slide 0 - Welcome
    if (slideIndex === 0) {
      return <Slide1 onStart={() => setSlideIndex(1)} />;
    }

    // Slides 1..4 - Dress slides (include fourth tshirt look)
    if (slideIndex >= 1 && slideIndex <= 4) {
      const data = dresses[slideIndex - 1];
      const indicator =
        slideIndex === 1
          ? "One of four surprises"
          : slideIndex < 4
          ? "Just a few more to see..."
          : "Almost there...";
      const playfulTitle = `Look #${slideIndex}`;
      return (
        <DressSlide
          title={playfulTitle}
          images={data.images}
          onPrev={() => setSlideIndex(slideIndex === 1 ? 0 : slideIndex - 1)}
          onNext={() => setSlideIndex(slideIndex + 1)}
          indicator={indicator}
        />
      );
    }

    // Slide 5 - Selection (after 4 looks)
    if (slideIndex === 5) {
      return (
        <SelectionSlide
          dresses={dresses.map((d, idx) => ({
            id: d.id,
            title: `Look #${idx + 1}`,
            thumbnail: d.thumbnail,
          }))}
          selected={selected}
          onToggle={toggle}
          canSubmit={canSubmit}
          onSubmit={() => setSlideIndex(6)}
        />
      );
    }

    // Slide 6 - Thank you
    if (slideIndex === 6) {
      return (
        <section className="relative overflow-hidden">
          <div
            className={[
              "mx-auto max-w-md text-center rounded-2xl bg-white/80 backdrop-blur-sm ring-1 ring-rose-100 shadow-sm p-8",
              "transition duration-500 ease-out",
              "opacity-0 scale-95",
              "data-[enter=false]:opacity-100 data-[enter=false]:scale-100",
              "motion-reduce:transition-none",
            ].join(" ")}
            data-enter={isEntering ? "true" : "false"}
          >
            <h2 className="text-3xl sm:text-4xl font-semibold text-rose-700 leading-tight tracking-tight">
              Got It, My Love!
            </h2>
            <p className="mt-2 text-slate-700">
              Thanks for playing along! Can't wait to see you in them. 😉
            </p>
          </div>
        </section>
      );
    }

    return null;
  }, [slideIndex, selected, toggle, canSubmit, isEntering]);

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full rounded-3xl bg-gradient-to-b from-pink-50 to-white shadow-md ring-1 ring-rose-100 p-6 sm:p-10">
        <div
          key={transitionKey}
          className={[
            "container mx-auto px-4 sm:px-6",
            "max-w-3xl md:max-w-4xl",
            "transition-opacity transition-transform duration-200 ease-out",
            "opacity-0 translate-y-2",
            "data-[enter=false]:opacity-100 data-[enter=false]:translate-y-0",
            "motion-reduce:transition-none motion-reduce:transform-none",
          ].join(" ")}
          data-enter={isEntering ? "true" : "false"}
        >
          {content}
        </div>

        {/* Footer navigation to Selection and bounds handling */}
        {slideIndex >= 1 && slideIndex <= 4 && (
          <div className="mt-3 text-right">
            <button
              type="button"
              className="text-xs text-slate-500 underline hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2 rounded transition-colors transition-transform active:scale-95 motion-reduce:transition-none"
              onClick={() => setSlideIndex(5)}
              aria-label="Skip to selection"
            >
              I've seen enough, take me to the finals!
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;