// SAMPLE DATA. Every value here is illustrative and invented for the demo.
// It is not a real stone and not a real laboratory report. When real inventory
// exists, replace this file with the stone's actual report data and link to the
// issuing lab's own online verification.

export type FieldKey = 'weight' | 'measurements' | 'cut' | 'colour' | 'species' | 'treatment' | 'origin';

export interface ReportField {
  key: FieldKey;
  label: string;
  value: string;
  plain: string; // what it means, in plain words
  why: string; // why it matters for what you pay
}

export interface StoryStep {
  stage: string;
  place: string;
  detail: string;
  documented: boolean; // only show as fact what can be proven
}

export interface PriceDriver {
  label: string;
  share: number; // percent of the example price
  note: string;
}

export const stone = {
  name: 'Padparadscha sapphire',
  reportTitle: 'Sample coloured stone report',
  reportNote: 'Modelled on the fields of a GIA coloured stone report. Not a GIA document.',
  reportNumber: 'SAMPLE-0001',
  hue: { pink: '#f2a6a0', orange: '#f4b27a', stone: '#f3a98c' },
  fields: [
    {
      key: 'weight',
      label: 'Weight',
      value: '2.04 ct',
      plain: 'One carat is 0.2 grams. This stone weighs a little over 0.4 g.',
      why: 'Price per carat jumps at size steps. Fine padparadscha over 2 ct is far rarer than under 1 ct, so the per carat rate climbs, not just the total.',
    },
    {
      key: 'measurements',
      label: 'Measurements',
      value: '8.62 × 6.91 × 4.70 mm',
      plain: 'Length × width × depth. This is how big it looks from the top.',
      why: 'Two stones of the same weight can face up very differently. A deep stone hides weight underneath and looks smaller for the money.',
    },
    {
      key: 'cut',
      label: 'Shape and cutting style',
      value: 'Oval, mixed cut',
      plain: 'Brilliant style facets on top, step style facets below. Common for sapphire.',
      why: 'Coloured stones are cut to save weight and show colour, not for sparkle grades. A dark or see through window in the centre is a cut flaw worth asking about.',
    },
    {
      key: 'colour',
      label: 'Colour',
      value: 'Pinkish orange',
      plain: 'Padparadscha sits in a narrow band between pink and orange. Too far either way and it is just a pink or orange sapphire.',
      why: 'This single word decides the name, and the name can double the price. Labs do not always agree on the edge cases.',
    },
    {
      key: 'species',
      label: 'Species and variety',
      value: 'Natural corundum, padparadscha sapphire',
      plain: 'Corundum is the mineral. Ruby and every sapphire colour are corundum too.',
      why: '"Natural" rules out lab grown stones, which look the same and cost a small fraction.',
    },
    {
      key: 'treatment',
      label: 'Treatment',
      value: 'No indications of heating',
      plain: 'Most sapphires are heated to improve colour and clarity. The lab found no sign this one was.',
      why: 'Unheated is the single biggest premium in this sheet. Also watch for "diffusion" (colour added through the surface), which is worth far less and must be disclosed.',
    },
    {
      key: 'origin',
      label: 'Geographic origin',
      value: 'Sri Lanka',
      plain: 'The lab\u2019s opinion of where it was mined, based on inclusions and chemistry.',
      why: 'Sri Lanka is the classic source for padparadscha and carries a premium. Origin is an opinion, not a certainty, and labs can differ.',
    },
  ] as ReportField[],
  story: [
    { stage: 'Mined', place: 'Ratnapura, Sri Lanka', detail: 'Alluvial gravel pit. Rough sold at a local market.', documented: false },
    { stage: 'Cut', place: 'Beruwala, Sri Lanka', detail: 'Oval mixed cut, 3.1 ct rough to 2.04 ct finished.', documented: true },
    { stage: 'Graded', place: 'Independent laboratory', detail: 'Species, treatment and origin tested.', documented: true },
    { stage: 'Offered', place: 'To you', detail: 'Report, video and this page travel with the stone.', documented: true },
  ] as StoryStep[],
  price: {
    examplePerCarat: 9500,
    drivers: [
      { label: 'Base: natural sapphire of this size', share: 30, note: 'What a clean pink or orange sapphire this size might fetch.' },
      { label: 'Padparadscha colour', share: 30, note: 'The name premium for landing in the pink orange band.' },
      { label: 'Unheated', share: 25, note: 'Paid for the lab finding no heating.' },
      { label: 'Sri Lankan origin', share: 10, note: 'Classic source premium.' },
      { label: 'Report and handling', share: 5, note: 'Lab fee, insurance, shipping.' },
    ] as PriceDriver[],
  },
};
