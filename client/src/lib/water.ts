import type { Task } from '../../../shared/types';

export const LITERS = [0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3];
export const DEFAULT_LITERS = 2; // about 8 glasses

// keep in sync with the 'water' keywords in server/src/xp.ts
export const isWaterTitle = (title: string) => /water|drink|hydrat|آب|نوشید/i.test(title);
export const litersOf = (t: Task) => t.liters ?? DEFAULT_LITERS;
