import { SUBJECTS, GRADES, YEARS, TERMS } from '../constants';
import { Paper } from '../types';

export function generatePapers(): Paper[] {
  const allPapers: Paper[] = [];
  let id = 1;

  for (const grade of GRADES) {
    for (const subj of SUBJECTS) {
      for (const year of YEARS) {
        for (const term of TERMS) {
          for (const paper of subj.papers) {
            // Skip Paper 3 for Gr10/11 (to keep data realistic)
            if (paper === 3 && grade < 12) continue;
            
            allPapers.push({
              id: id++,
              grade,
              subject: subj.name,
              emoji: subj.emoji,
              color: subj.color,
              paper,
              year,
              term
            });
          }
        }
      }
    }
  }

  return allPapers;
}
