import { Subject } from './types';

export const SUBJECTS: Subject[] = [
  { name: 'Mathematics', papers: [1, 2], color: '#2d7a52', emoji: '📐' },
  { name: 'Mathematical Literacy', papers: [1, 2], color: '#5aab7d', emoji: '🔢' },
  { name: 'Physical Sciences', papers: [1, 2], color: '#1a4a31', emoji: '⚗️' },
  { name: 'Life Sciences', papers: [1, 2], color: '#3d8c5e', emoji: '🧬' },
  { name: 'English HL', papers: [1, 2, 3], color: '#c8923a', emoji: '📖' },
  { name: 'Afrikaans HL', papers: [1, 2, 3], color: '#b07d2e', emoji: '📝' },
  { name: 'History', papers: [1, 2], color: '#8b6914', emoji: '🏛️' },
  { name: 'Geography', papers: [1, 2], color: '#4a7c3f', emoji: '🌍' },
  { name: 'Accounting', papers: [1], color: '#2c5282', emoji: '💼' },
  { name: 'Business Studies', papers: [1], color: '#744210', emoji: '📊' },
  { name: 'Economics', papers: [1, 2], color: '#553c9a', emoji: '📈' },
];

export const GRADES = [10, 11, 12];
export const YEARS = Array.from({ length: 16 }, (_, i) => 2010 + i); // 2010–2025
export const TERMS = [2, 4];
