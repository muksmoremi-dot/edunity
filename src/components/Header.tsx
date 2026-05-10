/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function Header() {
  return (
    <header className="bg-forest border-b-2 border-gold sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-[70px] flex items-center justify-between">
        <a href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-linear-to-br from-gold to-gold-light rounded-lg grid place-items-center text-forest font-black font-display text-xl shrink-0">
            E
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-bold text-cream tracking-tight">Edunity</div>
            <div className="text-[10px] text-gold-light tracking-widest uppercase font-medium">Learning Center</div>
          </div>
        </a>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#papers" className="text-mint hover:text-gold-light text-sm font-medium transition-colors">Past Papers</a>
          <a href="#grades" className="text-mint hover:text-gold-light text-sm font-medium transition-colors">Grades</a>
          <a href="#" className="text-mint hover:text-gold-light text-sm font-medium transition-colors">About Us</a>
          <a href="#" className="text-mint hover:text-gold-light text-sm font-medium transition-colors">Contact</a>
          <a href="#" className="bg-gold hover:bg-gold-light text-forest px-4.5 py-2 rounded-md text-sm font-bold transition-colors">
            Study Tips ✦
          </a>
        </nav>
      </div>
    </header>
  );
}
