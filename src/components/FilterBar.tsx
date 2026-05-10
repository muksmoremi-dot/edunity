/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Dispatch, SetStateAction } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { SUBJECTS, YEARS } from '../constants';
import { FilterState, Paper } from '../types';

interface FilterBarProps {
  state: FilterState;
  setState: Dispatch<SetStateAction<FilterState>>;
  resultCount: number;
}

export function FilterBar({ state, setState, resultCount }: FilterBarProps) {
  const updateFilter = (key: keyof FilterState, value: string) => {
    setState(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setState({
      grade: 'all',
      term: 'all',
      subject: 'all',
      paper: 'all',
      year: 'all',
      search: '',
    });
  };

  return (
    <div className="bg-white border border-gold/20 rounded-2xl p-7 mb-10 shadow-xl shadow-forest/10">
      <div className="text-[11px] tracking-widest uppercase text-muted font-semibold mb-5">🔍 Filter Papers</div>
      
      <div className="flex flex-wrap gap-x-12 gap-y-6 items-start">
        {/* Term */}
        <div className="flex flex-col gap-2">
          <div className="text-[11px] tracking-widest uppercase text-muted font-semibold">Term</div>
          <div className="flex flex-wrap gap-1.5">
            {['all', '2', '4'].map(term => (
              <button
                key={term}
                onClick={() => updateFilter('term', term)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all border ${
                  state.term === term 
                    ? 'bg-forest border-forest text-white' 
                    : 'bg-transparent border-gold/20 text-ink hover:border-emerald hover:text-emerald'
                }`}
              >
                {term === 'all' ? 'All Terms' : `Term ${term}`}
              </button>
            ))}
          </div>
        </div>

        {/* Separator */}
        <div className="hidden lg:block w-px self-stretch bg-gold/15" />

        {/* Subject */}
        <div className="flex flex-col gap-2 flex-1 min-w-[300px]">
          <div className="text-[11px] tracking-widest uppercase text-muted font-semibold">Subject</div>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => updateFilter('subject', 'all')}
              className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all border ${
                state.subject === 'all' 
                  ? 'bg-forest border-forest text-white' 
                  : 'bg-transparent border-gold/20 text-ink hover:border-emerald hover:text-emerald'
              }`}
            >
              All Subjects
            </button>
            {SUBJECTS.map(subj => (
              <button
                key={subj.name}
                onClick={() => updateFilter('subject', subj.name)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all border ${
                  state.subject === subj.name 
                    ? 'bg-forest border-forest text-white' 
                    : 'bg-transparent border-gold/20 text-ink hover:border-emerald hover:text-emerald'
                }`}
              >
                {subj.name}
              </button>
            ))}
          </div>
        </div>

        {/* Separator */}
        <div className="hidden lg:block w-px self-stretch bg-gold/15" />

        {/* Paper No */}
        <div className="flex flex-col gap-2">
          <div className="text-[11px] tracking-widest uppercase text-muted font-semibold">Paper No.</div>
          <div className="flex flex-wrap gap-1.5">
            {['all', '1', '2', '3'].map(p => (
              <button
                key={p}
                onClick={() => updateFilter('paper', p)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all border ${
                  state.paper === p 
                    ? 'bg-forest border-forest text-white' 
                    : 'bg-transparent border-gold/20 text-ink hover:border-emerald hover:text-emerald'
                }`}
              >
                {p === 'all' ? 'All' : `Paper ${p}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gold/20 flex flex-wrap gap-4 items-center">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted size-4" />
          <input
            type="text"
            value={state.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            placeholder="Search subject, year…"
            className="w-full pl-10 pr-4 py-2 bg-cream border-1.5 border-gold/20 rounded-lg text-sm outline-none focus:border-emerald transition-colors"
          />
        </div>

        {/* Year Select */}
        <div className="relative">
          <select
            value={state.year}
            onChange={(e) => updateFilter('year', e.target.value)}
            className="appearance-none bg-cream border-1.5 border-gold/20 rounded-lg pl-3.5 pr-10 py-2 text-sm font-medium focus:border-emerald outline-none cursor-pointer transition-colors"
          >
            <option value="all">All Years</option>
            {[...YEARS].reverse().map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12">
              <path d="M6 8L1 3h10z" fill="currentColor" />
            </svg>
          </div>
        </div>

        {/* Results Counter */}
        <div className="text-[13px] text-muted whitespace-nowrap">
          Showing <strong className="text-forest">{resultCount}</strong> papers
        </div>

        {/* Reset */}
        <button
          onClick={resetFilters}
          className="flex items-center gap-2 px-4 py-2 border-1.5 border-gold/20 rounded-lg text-[13px] font-semibold text-muted hover:border-gold hover:text-gold transition-all"
        >
          <RotateCcw className="size-3.5" />
          Reset
        </button>
      </div>
    </div>
  );
}
