/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface GradeTabsProps {
  currentGrade: string;
  setGrade: (grade: string) => void;
}

export function GradeTabs({ currentGrade, setGrade }: GradeTabsProps) {
  const grades = [
    { id: 'all', label: 'All Grades' },
    { id: '10', label: 'Grade 10' },
    { id: '11', label: 'Grade 11' },
    { id: '12', label: 'Grade 12' },
  ];

  return (
    <div id="grades" className="flex gap-1 bg-white border border-gold/20 rounded-xl p-1.5 shadow-xl shadow-forest/5 w-fit mb-8">
      {grades.map(grade => (
        <button
          key={grade.id}
          onClick={() => setGrade(grade.id)}
          className={`px-7 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            currentGrade === grade.id 
              ? 'bg-forest text-white shadow-lg' 
              : 'text-muted hover:text-forest hover:bg-paper'
          }`}
        >
          {grade.label}
        </button>
      ))}
    </div>
  );
}
