import React from "react";

type Slide1Props = {
  onStart: () => void;
};

const Slide1: React.FC<Slide1Props> = ({ onStart }) => {
  return (
    <section
      className="relative isolate min-h-[60vh] sm:min-h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl"
      aria-label="Welcome section"
    >
      {/* Animated soft gradient background overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-rose-100/70 via-pink-100/60 to-amber-100/60 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)] animate-[pulse_8s_ease-in-out_infinite]"
      />
      {/* Subtle noise/texture layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_1px_1px,#000_1px,transparent_1px)] [background-size:20px_20px]"
      />
      {/* Content */}
      <div className="relative z-10 w-full mx-auto px-4 sm:px-6 py-12 text-center max-w-3xl md:max-w-4xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-rose-700 drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">
          A Little Style Adventure for My Love
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-700">
          I saw these and instantly thought of you. Pick your favorites, beautiful!
        </p>

        <button
          type="button"
          onClick={onStart}
          className="mt-8 inline-flex items-center justify-center rounded-full bg-rose-600 px-7 py-3 text-white text-base sm:text-lg font-medium shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2 hover:bg-rose-700 active:scale-95 transition-colors transition-transform duration-200 motion-reduce:transition-none"
          aria-label="Start choosing dresses"
        >
          Let's Go!
        </button>
      </div>
    </section>
  );
};

export default Slide1;