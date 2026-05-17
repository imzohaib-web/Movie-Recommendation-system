import React from 'react';

const DEFAULT_HERO_BG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuARhVtSjrVo5aLQ26jZrWZEnnAo6B6UHL50ju4kBEu5ljb-1Y2b9NezKBr86CXO8LubwtFs923PRkor_F2rdadLIvGQsemo15lXhPqGTzYkM6tVFdfoAYzGSdYqcGYjPZz74CWgt0H657kqjwqiBnoFdb-fbddCvLW-DBJWXB2x0m0bGGUv1J74W87IyHGPnAQlqSAh5Na18pViHtDGirVgD3_aulApiHJZiglcj0RwvY32-k-Cs3vqe_VwWQLj4hoA8QCIebGiskCG';

const Hero = ({ featuredMovie }) => {
  const displayTitle = featuredMovie?.title || 'Neon Horizon';
  const heroTitle = displayTitle.toUpperCase();
  const rating = featuredMovie?.rating;
  const backgroundSrc = featuredMovie?.poster || DEFAULT_HERO_BG;

  return (
    <header className="relative w-full h-[870px] min-h-[600px] flex items-end pb-24 md:pb-32 px-container-margin-mobile md:px-container-margin-desktop pt-32">
      <div className="absolute inset-0 z-0">
        <img
          alt={`${displayTitle} background`}
          className="w-full h-full object-cover"
          src={backgroundSrc}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-3xl flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-surface-variant/80 backdrop-blur-md rounded-full font-label-sm text-label-sm text-on-surface uppercase tracking-wider border border-white/10">
            Featured
          </span>
          <span className="px-3 py-1 bg-surface-variant/80 backdrop-blur-md rounded-full font-label-sm text-label-sm text-on-surface uppercase tracking-wider border border-white/10">
            AI Pick
          </span>
          {rating != null && (
            <span className="font-label-sm text-label-sm text-surface-tint flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
              {rating}/10
            </span>
          )}
        </div>
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
          {heroTitle}
        </h1>
        <p className="font-body-lg text-body-lg text-secondary max-w-2xl line-clamp-3">
          {featuredMovie
            ? `Discover movies similar to ${displayTitle} and explore our AI-powered recommendations.`
            : "In a sprawling megalopolis where AI dictates destiny, a rogue detective uncovers a glitch in the city's omniscient mainframe. As the line between humanity and code blurs, she must race against time to prevent a digital apocalypse."}
        </p>
        <div className="flex flex-wrap items-center gap-4 mt-2">
          <button className="px-8 py-3 bg-primary-container text-white font-headline-md text-[16px] rounded-lg flex items-center gap-2 hover:bg-inverse-primary hover:shadow-[0_0_20px_rgba(229,9,20,0.4)] transition-all duration-300">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              play_arrow
            </span>
            Play Now
          </button>
          <button className="px-8 py-3 glass-panel text-on-surface font-headline-md text-[16px] rounded-lg flex items-center gap-2 hover:bg-white/10 transition-all duration-300">
            <span className="material-symbols-outlined">info</span>
            More Info
          </button>
        </div>
      </div>
    </header>
  );
};

export default Hero;
