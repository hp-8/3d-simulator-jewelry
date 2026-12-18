// SAMPLE DATA. Illustrative and invented for the demo.
import { corundum } from './corundum';

const graded = { stage: 'Graded', place: 'Independent laboratory', detail: 'Species, treatment and origin tested.', documented: true };
const offered = { stage: 'Offered', place: 'To you', detail: 'Report, video and this page travel with the stone.', documented: true };
const handling = { label: 'Report and handling', share: 5, note: 'Lab fee, insurance, shipping.' };

export const ruby = corundum({
  id: 'ruby-sample',
  name: 'Ruby',
  number: 'SAMPLE-0003',
  carats: 1.21,
  mm: '6.92 × 5.88 × 3.71 mm',
  shape: 'cushion',
  cutLabel: 'Cushion, mixed cut',
  aspect: 1.18,
  refCaratScale: 0.92,
  colour: '#c0182e',
  colourValue: 'Red',
  colourPlain: 'Ruby is red corundum. When the red is too light or too pink, the stone is called pink sapphire instead.',
  colourWhy: 'The step from "pink sapphire" to "ruby" can multiply the price. Trade names like "pigeon blood" are lab opinions, and labs apply them differently.',
  band: {
    from: '#f19bb6', to: '#7a0a1c', start: 62, prompt: 'Move from light to deep and see where ruby begins',
    ranges: [
      { upTo: 35, label: 'Pink sapphire', verdict: 'Too light or pink. This would be sold as pink sapphire.' },
      { upTo: 85, label: 'Ruby', verdict: 'Red enough to be called ruby.', isThisStone: true },
      { upTo: 100, label: 'Too dark', verdict: 'Still ruby, but so dark it looks blackish in dim light, which costs value.' },
    ],
  },
  variety: 'ruby',
  heated: true,
  origin: 'Mozambique',
  originWhy: 'Mozambique supplies much of today\u2019s fine ruby. Burma (Myanmar) carries a higher premium but also import restrictions in some markets, so check rules for your buyers.',
  story: [
    { stage: 'Mined', place: 'Montepuez region, Mozambique', detail: 'Bought as rough at a tender.', documented: true },
    { stage: 'Heated and cut', place: 'Bangkok, Thailand', detail: 'Low temperature heating, then cushion cut.', documented: false },
    graded, offered,
  ],
  perCarat: 4800,
  calcVariety: 'ruby',
  drivers: [
    { label: 'Base: natural corundum of this size', share: 35, note: 'A clean commercial red corundum.' },
    { label: 'Ruby colour', share: 40, note: 'The premium for a saturated, even red.' },
    { label: 'Mozambique origin', share: 10, note: 'A respected modern source.' },
    { label: 'Cut and brightness', share: 10, note: 'Good light return, no window.' },
    handling,
  ],
});

export const blueSapphire = corundum({
  id: 'blue-sapphire-sample',
  name: 'Blue sapphire',
  number: 'SAMPLE-0004',
  carats: 3.06,
  mm: '9.84 × 7.70 × 5.21 mm',
  shape: 'oval',
  cutLabel: 'Oval, mixed cut',
  aspect: 1.28,
  refCaratScale: 0.62,
  colour: '#2346b8',
  colourValue: 'Blue',
  colourPlain: 'The best blues are vivid and medium in tone. Too light looks watery, too dark looks inky.',
  colourWhy: 'Tone and saturation drive most of the price. A "royal blue" or "cornflower" name is a lab or trade opinion, not a standard grade.',
  band: {
    from: '#a9c4f2', to: '#0b1a55', start: 55, prompt: 'Move from light to dark and see where value peaks',
    ranges: [
      { upTo: 30, label: 'Light', verdict: 'Light blue. Pretty, but priced well below the middle.' },
      { upTo: 75, label: 'Vivid middle', verdict: 'The vivid middle tone buyers pay most for.', isThisStone: true },
      { upTo: 100, label: 'Inky', verdict: 'Too dark. Looks black in low light and loses value fast.' },
    ],
  },
  variety: 'blue sapphire',
  heated: true,
  origin: 'Sri Lanka',
  originWhy: 'Sri Lanka is known for bright blues. Kashmir and Burma carry higher premiums. Madagascar and Australia are often priced lower.',
  story: [
    { stage: 'Mined', place: 'Ratnapura, Sri Lanka', detail: 'Alluvial pit, rough sold locally.', documented: false },
    { stage: 'Cut', place: 'Beruwala, Sri Lanka', detail: 'Oval mixed cut after heating.', documented: true },
    graded, offered,
  ],
  perCarat: 3200,
  calcVariety: 'blue',
  drivers: [
    { label: 'Base: natural blue sapphire of this size', share: 45, note: 'A heated, clean blue over 3 ct.' },
    { label: 'Vivid tone', share: 30, note: 'Paid for landing in the vivid middle.' },
    { label: 'Sri Lankan origin', share: 10, note: 'Known for bright, lively blues.' },
    { label: 'Size step over 3 ct', share: 10, note: 'Crossing 3 ct lifts the per carat rate.' },
    handling,
  ],
});

export const pinkSapphire = corundum({
  id: 'pink-sapphire-sample',
  name: 'Pink sapphire',
  number: 'SAMPLE-0005',
  carats: 1.48,
  mm: '7.41 × 7.38 × 4.40 mm',
  shape: 'round',
  cutLabel: 'Round, brilliant cut',
  aspect: 1,
  refCaratScale: 0.85,
  colour: '#ef6fa3',
  colourValue: 'Purplish pink',
  colourPlain: 'Pink sapphire ranges from soft pastel to hot pink. Deeper reds cross into ruby.',
  colourWhy: 'Hot, saturated pinks are worth the most. A secondary purple tone is common and lowers the price slightly.',
  band: {
    from: '#f7c9d9', to: '#c3123f', start: 55, prompt: 'Move the saturation and see when pink becomes ruby',
    ranges: [
      { upTo: 25, label: 'Pastel', verdict: 'Pastel pink. Popular, but the lowest price band.' },
      { upTo: 75, label: 'Hot pink', verdict: 'Saturated pink, the sweet spot for pink sapphire.', isThisStone: true },
      { upTo: 100, label: 'Ruby', verdict: 'Red enough that a lab may call it ruby.' },
    ],
  },
  variety: 'pink sapphire',
  heated: false,
  origin: 'Madagascar',
  originWhy: 'Madagascar is the main modern source of pink sapphire. Origin matters less here than for ruby or blue sapphire.',
  story: [
    { stage: 'Mined', place: 'Ilakaka, Madagascar', detail: 'Rough bought through a local dealer.', documented: false },
    { stage: 'Cut', place: 'Jaipur, India', detail: 'Round brilliant to show off colour evenly.', documented: true },
    graded, offered,
  ],
  perCarat: 2100,
  calcVariety: 'pink',
  drivers: [
    { label: 'Base: natural pink sapphire of this size', share: 50, note: 'A clean pink over 1 ct.' },
    { label: 'Saturation', share: 20, note: 'Hot pink rather than pastel.' },
    { label: 'Unheated', share: 20, note: 'Paid for the lab finding no heating.' },
    { label: 'Round cut', share: 5, note: 'Rounds lose more rough, so they cost a little more.' },
    handling,
  ],
});

export const greenSapphire = corundum({
  id: 'green-sapphire-sample',
  name: 'Green sapphire',
  number: 'SAMPLE-0006',
  carats: 2.35,
  mm: '8.90 × 7.02 × 4.85 mm',
  shape: 'emerald',
  cutLabel: 'Octagonal, step cut',
  aspect: 1.27,
  refCaratScale: 0.7,
  colour: '#3d8f5a',
  colourValue: 'Bluish green',
  colourPlain: 'Green sapphire runs from olive and yellowish greens to teal. Clean, bright greens are the most wanted.',
  colourWhy: 'Green sapphire is far cheaper than emerald, which makes it a good value pitch. Olive or grey tones lower the price, teal raises it.',
  band: {
    from: '#8f9a4a', to: '#1f7a74', start: 60, prompt: 'Move from olive to teal and see what buyers prefer',
    ranges: [
      { upTo: 30, label: 'Olive', verdict: 'Olive or yellowish green. The lowest price band.' },
      { upTo: 70, label: 'Green', verdict: 'Clean green, the most wanted.', isThisStone: true },
      { upTo: 100, label: 'Teal', verdict: 'Teal is fashionable and often sold as its own category.' },
    ],
  },
  variety: 'green sapphire',
  heated: false,
  origin: 'Australia',
  originWhy: 'Australia and Thailand are common green sapphire sources. Origin rarely adds a big premium for green sapphire.',
  story: [
    { stage: 'Mined', place: 'Anakie fields, Queensland, Australia', detail: 'Bought from a small miner.', documented: true },
    { stage: 'Cut', place: 'Bangkok, Thailand', detail: 'Step cut to calm the colour zoning.', documented: true },
    graded, offered,
  ],
  perCarat: 900,
  calcVariety: 'green',
  drivers: [
    { label: 'Base: natural green sapphire of this size', share: 60, note: 'A clean green over 2 ct.' },
    { label: 'Clean green colour', share: 15, note: 'No olive or grey.' },
    { label: 'Unheated', share: 15, note: 'Less of a premium than for blue or pink.' },
    { label: 'Step cut', share: 5, note: 'Hides colour zoning well.' },
    handling,
  ],
});
