import React from "react";

export type SelectionDress = {
  id: number;
  title: string;
  thumbnail: string;
};

type SelectionSlideProps = {
  dresses: SelectionDress[];
  selected: number[];
  onToggle: (id: number) => void;
  canSubmit: boolean;
  onSubmit: () => void;
};

const SelectionSlide: React.FC<SelectionSlideProps> = ({
  dresses,
  selected,
  onToggle,
  canSubmit,
  onSubmit,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>, id: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle(id);
    }
  };

  return (
    <section className="space-y-6 px-4 sm:px-6 max-w-3xl md:max-w-4xl mx-auto">
      <header className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-rose-700 leading-tight tracking-tight">Which 3 Made You Smile the Most?</h2>
        <p className="text-sm text-slate-600">I know it's tough, they'd all look amazing on you!</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {dresses.map((d) => {
          const isSelected = selected.includes(d.id);
          return (
            <div
              key={d.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              onClick={() => onToggle(d.id)}
              onKeyDown={(e) => handleKeyDown(e, d.id)}
              className={[
                "relative group overflow-hidden rounded-xl aspect-[4/5] ring-2 outline-none",
                "transition duration-200 ease-out hover:shadow-lg hover:-translate-y-0.5",
                "motion-reduce:transition-none motion-reduce:transform-none",
                isSelected
                  ? "ring-rose-500 scale-[1.02]"
                  : "ring-slate-200 hover:ring-rose-300 hover:scale-[1.01]",
              ].join(" ")}
            >
              <img
                src={d.thumbnail}
                alt={d.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
              {isSelected && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-0 ring-2 ring-rose-500 rounded-xl" />
                  <span className="absolute top-2 right-2 inline-flex items-center rounded-full bg-rose-600 text-white text-xs px-2 py-0.5 shadow-sm">
                    Selected
                  </span>
                </div>
              )}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/50 to-transparent p-2">
                <p className="text-white text-xs sm:text-sm">{d.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col items-center justify-center gap-3">
        <p className="text-sm text-slate-600" aria-live="polite" aria-atomic="true">
          {selected.length}/3 selected
        </p>
        <button
          type="button"
          onClick={onSubmit}
          disabled={!canSubmit}
          className="inline-flex items-center justify-center rounded-full bg-rose-600 px-6 py-2.5 text-white font-medium hover:bg-rose-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors transition-transform active:scale-95 motion-reduce:transition-none"
          aria-disabled={!canSubmit}
          aria-label="Submit selected dresses"
        >
          These Are My Picks!
        </button>
      </div>
    </section>
  );
};

export default SelectionSlide;