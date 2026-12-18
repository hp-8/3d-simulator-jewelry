// SAMPLE DATA. Illustrative and invented for the demo. Not a real stone or a real lab report.
import type { Stone } from './types';

const emerald: Stone = {
  id: 'emerald-sample',
  name: 'Emerald',
  isSample: true,
  report: {
    title: 'Sample coloured stone report',
    number: 'SAMPLE-0002',
    note: 'Modelled on the fields of a GIA coloured stone report. Not a GIA document.',
  },
  carats: 1.52,
  visual: {
    shape: 'emerald',
    colour: '#2fa36b',
    aspect: 1.3,
    refCaratScale: 0.85,
    colourBand: {
      from: '#a9d8b0',
      to: '#0f5a36',
      start: 62,
      prompt: 'Move from light to deep and see how the trade names it',
      ranges: [
        { upTo: 25, label: 'Green beryl', verdict: 'Too light. Many labs would call this green beryl, not emerald.' },
        { upTo: 85, label: 'Emerald', verdict: 'Saturated enough to be called emerald.', isThisStone: true },
        { upTo: 100, label: 'Overly dark', verdict: 'Still emerald, but so dark it loses brightness and value.' },
      ],
    },
    treatment: {
      kind: 'fissures',
      untreatedLabel: 'No oil',
      treatedLabel: 'Oil filled',
      stoneIsTreated: true,
      note: 'Almost every emerald has surface reaching fissures. Oil or resin fills them so they show less. Toggle to see the fissures the filler hides.',
    },
  },
  fields: [
    { label: 'Weight', value: '1.52 ct', tool: 'size', plain: 'One carat is 0.2 grams.', why: 'Emerald is lighter than sapphire, so a 1.5 ct emerald looks bigger than a 1.5 ct sapphire. Compare by millimetres, not only carats.' },
    { label: 'Measurements', value: '7.90 × 6.05 × 4.10 mm', tool: 'facets', plain: 'Length × width × depth.', why: 'Shallow emeralds face up large but can look washed out. Deep ones hold colour but cost more per visible millimetre.' },
    { label: 'Shape and cutting style', value: 'Octagonal, step cut', tool: 'facets', plain: 'The classic "emerald cut": long parallel facets with clipped corners.', why: 'Clipped corners protect a stone that chips easily. Step facets show clarity clearly, so inclusions matter more in this cut.' },
    { label: 'Colour', value: 'Green', tool: 'colourBand', plain: 'Emerald is green beryl that is saturated enough. The line between emerald and green beryl is a judgement call.', why: 'A lab calling it "green beryl" instead of "emerald" can cut the value by most of it.' },
    { label: 'Species and variety', value: 'Natural beryl, emerald', plain: 'Beryl is the mineral. Aquamarine and morganite are beryl too.', why: '"Natural" rules out lab grown emerald, which is common and cheap.' },
    { label: 'Treatment', value: 'Clarity enhancement, minor', tool: 'treatment', plain: 'The stone has some oil or resin in its fissures. "Minor" is the lightest grade, then moderate, then significant.', why: 'Nearly all emeralds are filled, so this is normal. The grade is what matters: minor holds value, significant does not, and fillers can need redoing over time.' },
    { label: 'Geographic origin', value: 'Colombia', tool: 'inclusions', plain: 'The lab\u2019s opinion, based on inclusions such as three phase pockets typical of Colombian emerald.', why: 'Colombian origin carries the highest premium, with Zambia and Brazil after. Origin is an opinion and labs can differ.' },
  ],
  story: [
    { stage: 'Mined', place: 'Muzo region, Colombia', detail: 'Rough bought through a Bogotá dealer.', documented: false },
    { stage: 'Cut', place: 'Jaipur, India', detail: 'Octagonal step cut, 2.9 ct rough to 1.52 ct finished.', documented: true },
    { stage: 'Graded', place: 'Independent laboratory', detail: 'Species, filler level and origin tested.', documented: true },
    { stage: 'Offered', place: 'To you', detail: 'Report, video and this page travel with the stone.', documented: true },
  ],
  calc: { variety: 'emerald', treatment: 'Minor filling', origin: 'Colombia' },
  price: {
    perCarat: 4200,
    currency: 'USD',
    isExample: true,
    drivers: [
      { label: 'Base: natural emerald of this size', share: 45, note: 'A commercial emerald this size with typical filling.' },
      { label: 'Colour and saturation', share: 25, note: 'Paid for a lively mid green, not too light or dark.' },
      { label: 'Minor filling only', share: 10, note: 'Versus the moderate or significant grades.' },
      { label: 'Colombian origin', share: 15, note: 'The top source premium.' },
      { label: 'Report and handling', share: 5, note: 'Lab fee, insurance, shipping.' },
    ],
  },
};

export default emerald;
