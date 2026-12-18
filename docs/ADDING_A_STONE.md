# Adding a stone

Every stone page is driven by one data file. No component changes are needed.

1. Copy `src/stones/emerald.ts` to a new file, for example `src/stones/ruby-0142.ts`.
2. Fill in the fields. The shape is defined in `src/stones/types.ts`:
   * `id` is used in the link: `?view=stone&id=ruby-0142`.
   * `isSample: false` for a real stone. This removes the "sample" warnings.
   * `report.verifyUrl` should point to the lab's own online report check.
   * `visual.shape` is one of `oval`, `round`, `cushion`, `emerald`.
   * `visual.aspect` is length divided by width from the measurements.
   * Give a report line a `tool` to attach an interactive helper:
     `size`, `facets`, `colourBand`, `treatment`, `inclusions`.
   * `colourBand` and `treatment` are optional. Leave them out if they do not apply.
   * In `story`, set `documented: false` for any step you cannot prove with paperwork.
   * Set `price.isExample: false` only for real prices. `price` can be left out entirely.
3. Import the file in `src/stones/index.ts` and add it to the `stones` list.

The collection page (`?view=stone`) lists every registered stone.
