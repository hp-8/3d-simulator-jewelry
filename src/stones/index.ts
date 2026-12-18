import type { Stone } from './types';
import padparadscha from './padparadscha';
import emerald from './emerald';

// Register stones here. Order is the order they appear in the collection.
export const stones: Stone[] = [padparadscha, emerald];

export const getStone = (id: string | null) => stones.find((s) => s.id === id) ?? null;
