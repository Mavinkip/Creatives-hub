import { type ClassValue, clsx } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  // Simple className merger without clsx dependency
  return inputs
    .flat()
    .filter(Boolean)
    .join(' ')
    .trim()
}

export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}
