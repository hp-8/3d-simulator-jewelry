// SAMPLE DATA. Illustrative and invented for the demo. Not a real stone or a real lab report.
import type { Stone } from './types';

const padparadscha: Stone = {
  id: 'padparadscha-sample',
  name: 'Padparadscha sapphire',
  isSample: true,
  report: {
    title: 'Sample coloured stone report',
    number: 'SAMPLE-0001',
    note: 'Modelled on the fields of a GIA coloured stone report. Not a GIA document.',
  },
  carats: 2.04,
  visual: {
    shape: 'oval',
    colour: '#f3a98c',
    aspect: 1.25,
    refCaratScale: 0.76,
    colourBand: {
      from: '#f2a6a0',
      to: '#f4b27a',
      start: 50,
      prompt: 'Move the colour and watch the name change',
      ranges: [
        { upTo: 30, label: 'Pink sapphire', verdict: 'Too pink. This would be sold as pink sapphire.' },
        { upTo: 70, label: 'Padparadscha', verdict: 'Inside the padparadscha band.', isThisStone: true },
        { upTo: 100, label: 'Orange sapphire', verdict: 'Too orange. This would be sold as orange sapphire.' },
      ],
    },
    treatment: {
      kind: 'silk',
      untreatedLabel: 'Unheated',
      treatedLabel: 'Heated',
      stoneIsTreated: false,
      note: 'Fine needles called silk survive in unheated stones. Heating dissolves most of them, which is one way labs tell the difference.',
    },
  },
  fields: [
    { label: 'Weight', value: '2.04 ct', tool: 'size', plain: 'One carat is 0.2 grams. This stone weighs a little over 0.4 g.', why: 'Price per carat jumps at size steps. Fine padparadscha over 2 ct is far rarer than under 1 ct, so the per carat rate climbs, not just the total.' },
    { label: 'Measurements', value: '8.62 × 6.91 × 4.70 mm', tool: 'facets', plain: 'Length × width × depth. This is how big it looks from the top.', why: 'Two stones of the same weight can face up very differently. A deep stone hides weight underneath and looks smaller for the money.' },
    { label: 'Shape and cutting style', value: 'Oval, mixed cut', tool: 'facets', plain: 'Brilliant style facets on top, step style facets below. Common for sapphire.', why: 'Coloured stones are cut to save weight and show colour, not for sparkle grades. A dark or see through window in the centre is a cut flaw worth asking about.' },
    { label: 'Colour', value: 'Pinkish orange', tool: 'colourBand', plain: 'Padparadscha sits in a narrow band between pink and orange. Too far either way and it is just a pink or orange sapphire.', why: 'This single word decides the name, and the name can double the price. Labs do not always agree on the edge cases.' },
    { label: 'Species and variety', value: 'Natural corundum, padparadscha sapphire', plain: 'Corundum is the mineral. Ruby and every sapphire colour are corundum too.', why: '"Natural" rules out lab grown stones, which look the same and cost a small fraction.' },
    { label: 'Treatment', value: 'No indications of heating', tool: 'treatment', plain: 'Most sapphires are heated to improve colour and clarity. The lab found no sign this one was.', why: 'Unheated is the single biggest premium in this sheet. Also watch for "diffusion" (colour added through the surface), which is worth far less and must be disclosed.' },
    { label: 'Geographic origin', value: 'Sri Lanka', tool: 'inclusions', plain: 'The lab\u2019s opinion of where it was mined, based on inclusions and chemistry.', why: 'Sri Lanka is the classic source for padparadscha and carries a premium. Origin is an opinion, not a certainty, and labs can differ.' },
  ],
  story: [
    { stage: 'Mined', place: 'Ratnapura, Sri Lanka', detail: 'Alluvial gravel pit. Rough sold at a local market.', documented: false },
    { stage: 'Cut', place: 'Beruwala, Sri Lanka', detail: 'Oval mixed cut, 3.1 ct rough to 2.04 ct finished.', documented: true },
    { stage: 'Graded', place: 'Independent laboratory', detail: 'Species, treatment and origin tested.', documented: true },
    { stage: 'Offered', place: 'To you', detail: 'Report, video and this page travel with the stone.', documented: true },
  ],
  calc: { variety: 'padparadscha', treatment: 'Unheated', origin: 'Sri Lanka' },
  price: {
    perCarat: 9500,
    currency: 'USD',
    isExample: true,
    drivers: [
      { label: 'Base: natural sapphire of this size', share: 30, note: 'What a clean pink or orange sapphire this size might fetch.' },
      { label: 'Padparadscha colour', share: 30, note: 'The name premium for landing in the pink orange band.' },
      { label: 'Unheated', share: 25, note: 'Paid for the lab finding no heating.' },
      { label: 'Sri Lankan origin', share: 10, note: 'Classic source premium.' },
      { label: 'Report and handling', share: 5, note: 'Lab fee, insurance, shipping.' },
    ],
  },
};

export default padparadscha;
