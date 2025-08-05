import React from "react";
import ImageGallery from "./ImageGallery";
import Navigation from "./Navigation";

type DressSlideProps = {
  title: string;
  images: string[];
  onPrev: () => void;
  onNext: () => void;
  indicator: string;
};

const DressSlide: React.FC<DressSlideProps> = ({
  title,
  images,
  onPrev,
  onNext,
  indicator,
}) => {
  return (
    <section className="space-y-6 px-4 sm:px-6 max-w-3xl md:max-w-4xl mx-auto">
      <header className="text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-rose-700 leading-tight tracking-tight">{title}</h2>
        <p className="mt-2 text-sm text-slate-600">{indicator}</p>
        <div className="mt-3 h-px w-24 mx-auto bg-gradient-to-r from-transparent via-rose-300 to-transparent" />
      </header>

      <ImageGallery images={images} altBase={title} />

      <Navigation onPrev={onPrev} onNext={onNext} indicator={indicator} />
    </section>
  );
};

export default DressSlide;