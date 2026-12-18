// The shape every stone file must follow. Add a stone by writing one data file
// that exports a `Stone` and listing it in ./index.ts. No component changes needed.

export type GemShape = 'oval' | 'round' | 'cushion' | 'emerald';

// Which interactive helper a report line opens, if any.
export type FieldTool = 'size' | 'facets' | 'colourBand' | 'treatment' | 'inclusions';

export interface ReportField {
  label: string;
  value: string;
  plain: string; // what it means, in plain words
  why: string; // why it matters for what you pay
  tool?: FieldTool;
}

export interface ColourBand {
  from: string; // slider left colour (hex)
  to: string; // slider right colour (hex)
  start: number; // where this stone's colour sits, 0 to 100
  prompt: string;
  // Named ranges across the slider, left to right. `upTo` is the right edge (0 to 100).
  ranges: { upTo: number; label: string; verdict: string; isThisStone?: boolean }[];
}

export interface TreatmentDemo {
  kind: 'silk' | 'fissures'; // what the 3D view shows inside the stone
  untreatedLabel: string;
  treatedLabel: string;
  stoneIsTreated: boolean; // what the report actually says
  note: string;
}

export interface StoryStep {
  stage: string;
  place: string;
  detail: string;
  documented: boolean; // only show as fact what can be proven
}

export interface PriceDriver {
  label: string;
  share: number; // percent of the example price, should total 100
  note: string;
}

export interface Stone {
  id: string; // used in the URL: ?view=stone&id=...
  name: string;
  isSample: boolean; // true shows the "sample, illustrative" warnings everywhere
  report: { title: string; number: string; note: string; verifyUrl?: string };
  carats: number;
  visual: {
    shape: GemShape;
    colour: string; // hex body colour of the 3D render
    aspect: number; // length / width from the measurements
    refCaratScale?: number; // size of a 1 ct outline relative to this stone, for the weight tool
    colourBand?: ColourBand;
    treatment?: TreatmentDemo;
  };
  fields: ReportField[];
  story: StoryStep[];
  // Presets for this stone's price calculator. Labels must match options in ./pricing.ts.
  calc?: { variety: string; treatment: string; origin: string };
  price?: { perCarat: number; currency: string; isExample: boolean; drivers: PriceDriver[] };
}
