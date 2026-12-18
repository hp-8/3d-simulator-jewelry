import type { Stone } from './types';
import padparadscha from './padparadscha';
import emerald from './emerald';
import { ruby, blueSapphire, pinkSapphire, greenSapphire } from './more';

// Register stones here. Order is the order they appear in the collection.
export const stones: Stone[] = [padparadscha, ruby, blueSapphire, emerald, pinkSapphire, greenSapphire];

export const getStone = (id: string | null) => stones.find((s) => s.id === id) ?? null;
