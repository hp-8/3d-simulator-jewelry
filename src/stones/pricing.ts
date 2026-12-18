// ILLUSTRATIVE PRICING MODEL. These numbers are rough teaching examples, not market data,
// not an offer and not a valuation. Replace them with your own pricing before showing buyers.

export interface Option { label: string; mult: number; note: string }

export interface Variety {
  id: string;
  name: string;
  colour: string;
  base: number; // example USD per carat for a good quality, typically treated 1 ct stone
  treatments: Option[]; // first entry is the default
  origins: Option[];
}

const corundumTreatments = (untreated: number): Option[] => [
  { label: 'Heated', mult: 1, note: 'Standard and stable. Most corundum is heated.' },
  { label: 'Unheated', mult: untreated, note: 'Rarer, so priced higher. Needs a lab report to claim.' },
  { label: 'Diffusion', mult: 0.12, note: 'Colour added through the surface. Worth a fraction and must be disclosed.' },
  { label: 'Glass filled', mult: 0.05, note: 'Cracks filled with lead glass. Fragile and worth very little.' },
];

export const varieties: Variety[] = [
  { id: 'padparadscha', name: 'Padparadscha', colour: '#f3a98c', base: 3500, treatments: corundumTreatments(1.5), origins: [
    { label: 'Sri Lanka', mult: 1, note: 'The classic source.' },
    { label: 'Madagascar', mult: 0.75, note: 'Often priced lower.' },
  ] },
  { id: 'ruby', name: 'Ruby', colour: '#c0182e', base: 1500, treatments: corundumTreatments(2), origins: [
    { label: 'Mozambique', mult: 1, note: 'Major modern source.' },
    { label: 'Burma (Myanmar)', mult: 1.6, note: 'Highest premium. Import rules apply in some markets.' },
    { label: 'Thailand', mult: 0.7, note: 'Darker, often priced lower.' },
  ] },
  { id: 'blue', name: 'Blue sapphire', colour: '#2346b8', base: 900, treatments: corundumTreatments(1.6), origins: [
    { label: 'Sri Lanka', mult: 1, note: 'Bright, lively blues.' },
    { label: 'Burma (Myanmar)', mult: 1.3, note: 'Deep royal blues.' },
    { label: 'Kashmir', mult: 4, note: 'Legendary and very rare. Collector pricing.' },
    { label: 'Madagascar', mult: 0.85, note: 'Large supply.' },
  ] },
  { id: 'emerald', name: 'Emerald', colour: '#2fa36b', base: 1200, treatments: [
    { label: 'Minor filling', mult: 1, note: 'The lightest grade. Common and accepted.' },
    { label: 'No filling', mult: 2.5, note: 'Very rare. Big premium.' },
    { label: 'Moderate filling', mult: 0.6, note: 'Noticeable fissures, lower value.' },
    { label: 'Significant filling', mult: 0.3, note: 'Heavily treated. Fillers may need redoing.' },
  ], origins: [
    { label: 'Zambia', mult: 1, note: 'Bluish greens, large supply.' },
    { label: 'Colombia', mult: 1.3, note: 'The top premium.' },
    { label: 'Brazil', mult: 0.7, note: 'Usually priced lower.' },
  ] },
  { id: 'pink', name: 'Pink sapphire', colour: '#ef6fa3', base: 700, treatments: corundumTreatments(1.4), origins: [
    { label: 'Madagascar', mult: 1, note: 'Main modern source.' },
    { label: 'Sri Lanka', mult: 1.1, note: 'Small premium.' },
  ] },
  { id: 'green', name: 'Green sapphire', colour: '#3d8f5a', base: 250, treatments: corundumTreatments(1.2), origins: [
    { label: 'Australia', mult: 1, note: 'Common source.' },
    { label: 'Thailand', mult: 0.9, note: 'Often darker.' },
  ] },
];

export const qualities: Option[] = [
  { label: 'Commercial', mult: 0.35, note: 'Visible inclusions, uneven or dull colour.' },
  { label: 'Good', mult: 1, note: 'Eye clean, pleasant colour. What most jewellery uses.' },
  { label: 'Fine', mult: 2.4, note: 'Vivid colour, very clean. A small share of the market.' },
];

// Bigger stones are rarer, so the price per carat rises with size, not just the total.
export const sizeFactor = (ct: number) => (ct < 1 ? Math.pow(ct, 0.7) : Math.pow(ct, 0.55));

export const NO_REPORT_FACTOR = 0.7; // buyers commonly discount stones sold without a lab report

export interface Estimate { perCarat: number; total: number; low: number; high: number }

export function estimate(v: Variety, ct: number, quality: Option, treatment: Option, origin: Option, hasReport: boolean): Estimate {
  const perCarat = v.base * quality.mult * treatment.mult * origin.mult * sizeFactor(ct) * (hasReport ? 1 : NO_REPORT_FACTOR);
  const total = perCarat * ct;
  return { perCarat, total, low: total * 0.8, high: total * 1.2 };
}
