# Amer Karim - Electricity Calculator

The power side of current electricity as a working page: the power of a device written three ways, the energy
and the charge over a time, how much of the energy was useful, and the current a device draws from a supply.

Every number on the page comes from `lib.js`, the same file the test suite runs.

- Live page: https://amerkarim996.github.io/Amer-Karim-Electricity-Calculator/
- Source: https://github.com/amerkarim996/Amer-Karim-Electricity-Calculator

## What it does

- **The power three ways**: `V I`, `I² R` and `V² / R` side by side, so the three forms of the same quantity
  can be checked against each other with the numbers of the question rather than taken on trust.
- **Energy and charge**: the joules a power delivers over a time, the coulombs that passed, and the energy a
  charge carries across a potential difference, which is the same answer reached two ways.
- **Efficiency**: the useful energy over the energy that went in, as a fraction, as a percentage and as the
  energy wasted, with a useful energy larger than the input refused rather than reported as over 100 per cent.
- **The current a device draws**: the power over the supply voltage, which is the number a fuse has to cover.
- **One device at a time**: voltage, current and time in, and the power, energy, charge and resistance out.
- Refusals: a zero resistance, a zero time, a zero supply voltage, a useful energy that is negative or larger
  than the input, and text that is not a number.

## Run the tests

```bash
npm test
```

Seven groups cover the three ways of writing the power, the energy and the charge, the efficiency, the
current drawn, one device in full, what is refused, and the file defining the global the page calls.

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module, because Node takes the
`module.exports` path and would otherwise hide a broken browser global.

## Files

- `lib.js` - the power, the energy, the charge and the efficiency, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/electricity.test.mjs` - the suite.

## License

MIT, Amer Karim.