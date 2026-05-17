import React, { useEffect, useState } from 'react';

const PLACEHOLDER_POSTER = 'https://via.placeholder.com/300x450?text=No+Poster';

const MovieCard = ({ title, match, year, imageSrc, isAIPick, onClick }) => {
  const [imgSrc, setImgSrc] = useState(imageSrc || PLACEHOLDER_POSTER);

  useEffect(() => {
    setImgSrc(imageSrc || PLACEHOLDER_POSTER);
  }, [imageSrc]);

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className="group relative flex-none w-[160px] md:w-[220px] aspect-[2/3] rounded-[16px] overflow-hidden bg-surface-container-high cursor-pointer glow-hover transition-all duration-300"
    >
      <img
        alt={`${title} poster`}
        className="w-full h-full object-cover"
        src={imgSrc}
        onError={() => setImgSrc(PLACEHOLDER_POSTER)}
      />

      {isAIPick && (
        <div className="absolute top-3 left-3 px-2 py-1 bg-surface-dim/80 backdrop-blur-md rounded-md border border-primary/30 flex items-center gap-1 z-10">
          <span className="material-symbols-outlined text-[12px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
            auto_awesome
          </span>
          <span className="font-label-sm text-[10px] text-primary uppercase">AI Pick</span>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h3 className="font-headline-md text-[16px] text-white truncate">{title}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-label-sm text-[12px] text-primary">{match} Match</span>
          <span className="font-label-sm text-[12px] text-secondary">{year}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
