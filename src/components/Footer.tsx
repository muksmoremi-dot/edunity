/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function Footer() {
  return (
    <footer className="bg-forest border-t-2 border-gold pt-16 pb-8 px-6 text-mint">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <a href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-linear-to-br from-gold to-gold-light rounded-lg grid place-items-center text-forest font-black font-display text-xl shrink-0">
                E
              </div>
              <div className="leading-tight">
                <div className="font-display text-lg font-bold text-cream tracking-tight">Edunity</div>
                <div className="text-[10px] text-gold-light tracking-widest uppercase font-medium">Learning Center</div>
              </div>
            </a>
            <p className="text-sm text-sage leading-relaxed max-w-[260px]">
              Empowering South African learners with quality past papers and study resources aligned to the NSC curriculum.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-cream font-bold mb-5">Papers</h4>
            <ul className="flex flex-col gap-3 text-sm text-sage">
              <li><a href="#" className="hover:text-gold-light transition-colors">Grade 10 Papers</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">Grade 11 Papers</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">Grade 12 Papers</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">Term 2 Exams</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">Term 4 Exams</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-cream font-bold mb-5">Subjects</h4>
            <ul className="flex flex-col gap-3 text-sm text-sage">
              <li><a href="#" className="hover:text-gold-light transition-colors">Mathematics</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">Physical Sciences</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">Life Sciences</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">English HL</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">Accounting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-cream font-bold mb-5">Support</h4>
            <ul className="flex flex-col gap-3 text-sm text-sage">
              <li><a href="#" className="hover:text-gold-light transition-colors">About Edunity</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">Study Tips</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold-light transition-colors">Terms of Use</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gold/20 flex flex-col md:flex-row justify-between items-center gap-4 text-[13px] text-muted">
          <p>© 2025 <span className="text-gold font-medium">Edunity Learning Center</span>. All rights reserved.</p>
          <p>Built with ❤ for South African learners · NSC Aligned</p>
        </div>
      </div>
    </footer>
  );
}
