// SAMPLE DATA. Illustrative and invented for the demo. Not real stones or real lab reports.
// Shared builder for the corundum family (ruby and sapphires), which share report fields.
import type { ColourBand, PriceDriver, Stone, StoryStep } from './types';

interface CorundumInput {
  id: string;
  name: string;
  number: string;
  carats: number;
  mm: string;
  shape: Stone['visual']['shape'];
  cutLabel: string;
  aspect: number;
  refCaratScale: number;
  colour: string;
  colourValue: string;
  colourPlain: string;
  colourWhy: string;
  band: ColourBand;
  variety: string;
  heated: boolean;
  origin: string;
  originWhy: string;
  story: StoryStep[];
  perCarat: number;
  calcVariety: string;
  drivers: PriceDriver[];
}

const SAMPLE_NOTE = 'Modelled on the fields of a GIA coloured stone report. Not a GIA document.';

export function corundum(s: CorundumInput): Stone {
  return {
    id: s.id,
    name: s.name,
    isSample: true,
    report: { title: 'Sample coloured stone report', number: s.number, note: SAMPLE_NOTE },
    carats: s.carats,
    visual: {
      shape: s.shape,
      colour: s.colour,
      aspect: s.aspect,
      refCaratScale: s.refCaratScale,
      colourBand: s.band,
      treatment: {
        kind: 'silk',
        untreatedLabel: 'Unheated',
        treatedLabel: 'Heated',
        stoneIsTreated: s.heated,
        note: 'Fine needles called silk survive in unheated stones. Heating dissolves most of them, which is one way labs tell the difference.',
      },
    },
    fields: [
      { label: 'Weight', value: `${s.carats.toFixed(2)} ct`, tool: 'size', plain: 'One carat is 0.2 grams.', why: 'Price per carat rises at size steps such as 1, 2, 3 and 5 ct, because larger fine stones are much rarer.' },
      { label: 'Measurements', value: s.mm, tool: 'facets', plain: 'Length × width × depth. This is how big it looks from the top.', why: 'Two stones of the same weight can face up very differently. A deep stone hides weight underneath and looks smaller for the money.' },
      { label: 'Shape and cutting style', value: s.cutLabel, tool: 'facets', plain: 'The outline and the facet pattern.', why: 'Coloured stones are cut to keep weight and show colour. A see through "window" in the centre is a cut flaw worth asking about.' },
      { label: 'Colour', value: s.colourValue, tool: 'colourBand', plain: s.colourPlain, why: s.colourWhy },
      { label: 'Species and variety', value: `Natural corundum, ${s.variety}`, plain: 'Corundum is the mineral. Ruby and every sapphire colour are corundum.', why: '"Natural" rules out lab grown corundum, which looks the same and costs a small fraction.' },
      s.heated
        ? { label: 'Treatment', value: 'Indications of heating', tool: 'treatment', plain: 'The stone was heated to improve colour and clarity. This is standard and stable.', why: 'Most corundum on the market is heated, so this is normal and priced in. An unheated twin would cost noticeably more. Make sure the report does not also mention diffusion or glass filling, which are worth far less.' }
        : { label: 'Treatment', value: 'No indications of heating', tool: 'treatment', plain: 'The lab found no sign of heating.', why: 'Unheated is a major premium in corundum. Also watch for "diffusion" (colour added through the surface), which must be disclosed.' },
      { label: 'Geographic origin', value: s.origin, tool: 'inclusions', plain: 'The lab\u2019s opinion of where it was mined, based on inclusions and chemistry.', why: s.originWhy },
    ],
    story: s.story,
    calc: { variety: s.calcVariety, treatment: s.heated ? 'Heated' : 'Unheated', origin: s.origin },
    price: { perCarat: s.perCarat, currency: 'USD', isExample: true, drivers: s.drivers },
  };
}
