import React from "react";

type NavigationProps = {
  onPrev: () => void;
  onNext: () => void;
  disablePrev?: boolean;
  disableNext?: boolean;
  indicator?: string;
};

const btnBase =
  "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
const prevBase =
  "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus-visible:outline-slate-400";
const nextBase =
  "bg-rose-600 text-white hover:bg-rose-700 focus-visible:outline-rose-600";

const Navigation: React.FC<NavigationProps> = ({
  onPrev,
  onNext,
  disablePrev = false,
  disableNext = false,
  indicator,
}) => {
  return (
    <div className="mt-6 flex items-center gap-4">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous dress"
        disabled={disablePrev}
        className={`${btnBase} ${prevBase}`}
      >
        Prev
      </button>

      <div className="mx-auto text-sm text-slate-600" aria-live="polite" aria-atomic="true">
        {indicator}
      </div>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next dress"
        disabled={disableNext}
        className={`${btnBase} ${nextBase}`}
      >
        Next
      </button>
    </div>
  );
};

export default Navigation;