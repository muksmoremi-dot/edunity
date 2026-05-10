/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FilterBar } from './components/FilterBar';
import { GradeTabs } from './components/GradeTabs';
import { PaperCard } from './components/PaperCard';
import { Footer } from './components/Footer';
import { generatePapers } from './lib/data';
import { FilterState, Paper } from './types';

export default function App() {
  const [filters, setFilters] = useState<FilterState>({
    grade: 'all',
    term: 'all',
    subject: 'all',
    paper: 'all',
    year: 'all',
    search: '',
  });

  const allPapers = useMemo(() => generatePapers(), []);

  const filteredPapers = useMemo(() => {
    return allPapers.filter(p => {
      if (filters.grade !== 'all' && p.grade !== parseInt(filters.grade)) return false;
      if (filters.term !== 'all' && p.term !== parseInt(filters.term)) return false;
      if (filters.subject !== 'all' && p.subject !== filters.subject) return false;
      if (filters.paper !== 'all' && p.paper !== parseInt(filters.paper)) return false;
      if (filters.year !== 'all' && p.year !== parseInt(filters.year)) return false;
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const matchesSubject = p.subject.toLowerCase().includes(query);
        const matchesYear = p.year.toString().includes(query);
        const matchesGrade = `grade ${p.grade}`.includes(query);
        if (!matchesSubject && !matchesYear && !matchesGrade) return false;
      }
      return true;
    }).sort((a, b) => {
      // Sort: year desc, then grade asc, then subject asc, then paper asc
      if (b.year !== a.year) return b.year - a.year;
      if (a.grade !== b.grade) return a.grade - b.grade;
      if (a.subject !== b.subject) return a.subject.localeCompare(b.subject);
      return a.paper - b.paper;
    });
  }, [allPapers, filters]);

  // Limit visible papers for performance
  const displayPapers = useMemo(() => filteredPapers.slice(0, 80), [filteredPapers]);

  return (
    <div className="min-h-screen flex flex-col selection:bg-gold/30">
      <Header />
      
      <main className="flex-1">
        <Hero />
        
        <div className="max-w-7xl mx-auto px-6 py-12" id="papers">
          <FilterBar 
            state={filters} 
            setState={setFilters} 
            resultCount={filteredPapers.length} 
          />
          
          <GradeTabs 
            currentGrade={filters.grade} 
            setGrade={(grade) => setFilters(prev => ({ ...prev, grade }))} 
          />

          <div className="flex items-baseline gap-3 mb-8">
            <h2 className="font-display text-2xl font-bold text-forest whitespace-nowrap">
              Question Papers
            </h2>
            <div className="h-px bg-gold/20 flex-1" />
          </div>

          {displayPapers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {displayPapers.map((paper: Paper, index: number) => (
                <PaperCard key={paper.id} paper={paper} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white border border-gold/20 rounded-2xl">
              <div className="text-5xl mb-4">📂</div>
              <h3 className="font-display text-2xl font-bold text-forest mb-2">No Papers Found</h3>
              <p className="text-muted">Try adjusting your filters or search term to find what you're looking for.</p>
              <button 
                onClick={() => setFilters({
                  grade: 'all',
                  term: 'all',
                  subject: 'all',
                  paper: 'all',
                  year: 'all',
                  search: '',
                })}
                className="mt-6 text-gold font-bold hover:underline"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {filteredPapers.length > displayPapers.length && (
            <div className="mt-12 text-center p-8 bg-paper/50 rounded-2xl border border-gold/10">
              <p className="text-sm text-muted">
                Showing {displayPapers.length} of <strong>{filteredPapers.length}</strong> papers. 
                <br />
                Use filters to refine your search for more specific results.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
