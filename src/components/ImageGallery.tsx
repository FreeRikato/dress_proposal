import React from "react";

type ImageGalleryProps = {
  images: string[];
  altBase: string;
};

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, altBase }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {images.slice(0, 3).map((src, idx) => (
        <div
          key={src}
          className="aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-rose-100 bg-white shadow-sm transition duration-200 ease-out hover:shadow-lg hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
        >
          <img
            src={src}
            alt={`${altBase} ${idx + 1}`}
            className="w-full h-full object-cover rounded-[10px] opacity-0 data-[loaded=true]:opacity-100 transition-opacity duration-500 ease-out"
            loading="eager"
            onLoad={(e) => (e.currentTarget.dataset.loaded = 'true')}
          />
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;