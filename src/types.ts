export interface Subject {
  name: string;
  papers: number[];
  color: string;
  emoji: string;
}

export interface Paper {
  id: number;
  grade: number;
  subject: string;
  emoji: string;
  color: string;
  paper: number;
  year: number;
  term: number;
}

export interface FilterState {
  grade: string;
  term: string;
  subject: string;
  paper: string;
  year: string;
  search: string;
}
