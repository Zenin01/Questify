import React from 'react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/5 bg-slate-950/80 px-4 py-6 text-sm text-white/60 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-white">Questify</p>
          <p>Community knowledge platform for ambitious builders.</p>
        </div>
        <div className="flex flex-wrap gap-4 text-xs uppercase tracking-wide text-white/40">
          <span>Product</span>
          <span>Community</span>
          <span>Support</span>
          <span>Legal</span>
        </div>
        <p className="text-xs text-white/40">© {year} Questify. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

