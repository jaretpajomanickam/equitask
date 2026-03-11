import { Vote } from '../types';

export const SORTED_STORY_POINTS = [1, 2, 3, 5, 8, 13, 21];

export function calculateAverageStoryPoints(votes: Vote[]): number {
  if (!votes || votes.length === 0) return 0;
  
  const sum = votes.reduce((acc, vote) => acc + vote.storyPoints, 0);
  const avg = sum / votes.length;
  
  return Number(avg.toFixed(1));
}

export function getNearestFibonacci(value: number): number {
  if (value <= 1) return 1;
  let nearest = SORTED_STORY_POINTS[0];
  let minDiff = Math.abs(value - nearest);

  for (let i = 1; i < SORTED_STORY_POINTS.length; i++) {
    const diff = Math.abs(value - SORTED_STORY_POINTS[i]);
    if (diff < minDiff) {
      minDiff = diff;
      nearest = SORTED_STORY_POINTS[i];
    }
  }
  return nearest;
}

export function calculateDisagreementLevel(votes: Vote[]): 'low' | 'medium' | 'high' {
  if (!votes || votes.length < 2) return 'low';
  
  const points = votes.map(v => v.storyPoints);
  const min = Math.min(...points);
  const max = Math.max(...points);
  const diff = max - min;
  
  if (diff <= 2) return 'low';
  if (diff <= 5) return 'medium';
  return 'high';
}

export function getDisagreementWarning(level: 'low' | 'medium' | 'high'): string | null {
  if (level === 'high') return 'Significant disagreement detected. Team should discuss before proceeding.';
  if (level === 'medium') return 'Moderate disagreement. A quick sync is recommended.';
  return null;
}
