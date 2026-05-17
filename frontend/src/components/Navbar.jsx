import React from 'react';

const Navbar = () => {
  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-transparent backdrop-blur-[25px] flex justify-between items-center px-container-margin-mobile md:px-container-margin-desktop py-4">
        <div className="flex items-center gap-8">
          <span className="font-headline-md text-headline-md font-black text-primary-container tracking-tight">CINEAI</span>
          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-6">
            <li><a className="text-primary font-bold border-b-2 border-primary pb-1 block" href="#">Home</a></li>
            <li><a className="text-on-surface hover:text-primary transition-colors block py-1" href="#">Movies</a></li>
            <li><a className="text-on-surface hover:text-primary transition-colors block py-1" href="#">TV Shows</a></li>
            <li><a className="text-on-surface hover:text-primary transition-colors block py-1" href="#">My List</a></li>
          </ul>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-on-surface hover:text-primary transition-colors flex items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>search</span>
          </button>
          <button className="text-on-surface hover:text-primary transition-colors flex items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>notifications</span>
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-surface-variant cursor-pointer hover:border-primary transition-colors">
            <img alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbogwUmicc61bGcqdPDwXhEQE_6yCc30dkYxX7B6I77fe8_xdWm92pV2XLKr1IRsjXXian003wK4TrG-sKsE79P0siiTwKeMgd2ETsMBZbAcvwOvM1llJFu5Lf7SIt0xnU61C-QASU25pbEWgB2sfxnLH7LAQxZIuxZQzjR-2UKDT4dDZFbRN9ZzlM1lWah9CdNacrkI-0ngBI5OWADKkaymL9hhG_Tv5ZQyV9BJ-FTZH3xBl7-F9vvHqYdMadN42s-JUSpj-cNkyq" />
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Bottom Bar (Shown only on mobile) */}
      <div className="md:hidden fixed bottom-0 w-full z-50 glass-panel border-t-0 flex justify-around items-center py-4 px-4 pb-safe">
        <a className="flex flex-col items-center text-primary gap-1" href="#">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="font-label-sm text-[10px]">Home</span>
        </a>
        <a className="flex flex-col items-center text-on-surface-variant hover:text-primary transition-colors gap-1" href="#">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>movie</span>
          <span className="font-label-sm text-[10px]">Movies</span>
        </a>
        <a className="flex flex-col items-center text-on-surface-variant hover:text-primary transition-colors gap-1" href="#">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>tv</span>
          <span className="font-label-sm text-[10px]">TV</span>
        </a>
        <a className="flex flex-col items-center text-on-surface-variant hover:text-primary transition-colors gap-1" href="#">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>bookmark</span>
          <span className="font-label-sm text-[10px]">List</span>
        </a>
      </div>
    </>
  );
};

export default Navbar;
