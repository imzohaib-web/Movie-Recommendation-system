import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-12 bg-surface-dim border-t border-surface-variant flex flex-col md:flex-row justify-between items-center px-container-margin-mobile md:px-container-margin-desktop space-y-4 md:space-y-0 z-10 relative">
      <div className="font-headline-md text-headline-md font-black text-primary-container">
        CINEAI
      </div>
      <div className="flex flex-wrap justify-center gap-6">
        <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors opacity-80 hover:opacity-100" href="#">Privacy Policy</a>
        <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors opacity-80 hover:opacity-100" href="#">Terms of Service</a>
        <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors opacity-80 hover:opacity-100" href="#">Help Center</a>
        <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors opacity-80 hover:opacity-100" href="#">Contact Us</a>
      </div>
      <div className="font-label-sm text-label-sm text-on-surface-variant">
        © 2024 CINEAI. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
