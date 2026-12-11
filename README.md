# Amer Karim - Electricity Calculator

The Thanawiya electrostatics chapter as a working page: Coulomb's law with attraction or repulsion,
the field and potential of a point charge, the field and potential at a point from several charges,
capacitance, the energy in a charged capacitor, and capacitors in series and parallel. Every number on
the page comes from `lib.js`, the file the test suite runs.

Built by **Amer Karim**.

- Live page: https://amerkarim114-hab.github.io/Amer-Karim-Electricity-Calculator/
- Source: https://github.com/amerkarim114-hab/Amer-Karim-Electricity-Calculator

## The formulas

```
k = 8.9875517923e9 N m²/C²
F = k q1 q2 / r²          E = k q / r²          V = k q / r
E at a point = Σ k q (r − rᵢ) / |r − rᵢ|³        V at a point = Σ k q / |r − rᵢ|
C = Q / V                 U = ½ C V²            Q = C V
series: 1/C = Σ 1/Cᵢ      parallel: C = Σ Cᵢ
```

## Worked examples the tests assert

- **Two microcoulombs 10 cm apart:** force k·10⁻¹²/0.01, and the tool says they **repel**; with one
  charge negative the signed force flips and it says they **attract**.
- **Doubling one charge doubles the force; doubling the distance quarters it.**
- **Field and potential of a point charge:** E = kq/r² and V = kq/r, with the field falling as the
  square of the distance and the potential falling linearly.
- **Two equal positive charges at ±0.5 m:** at the midpoint the field is twice one charge's field and
  the potential is doubled; with opposite charges the field adds but the **potential cancels to zero**.
- **Two charges above and below the origin:** the field at the origin cancels in both components.
- **Capacitance:** Q = 10⁻⁴ C at 10 V is **10 µF**; the energy is **½CV² = 5×10⁻⁴ J**.
- **Capacitors:** two 2 µF in series give **1 µF**, in parallel **4 µF**, and 1, 2 and 3 µF in series
  give **0.545 µF**.

## What the tests also check

- 200 seeded multi-charge configurations where the library's field components and potential match a
  direct superposition computed in the test.
- Refusals: zero distance, negative distance, a non-number, a zero voltage in capacitance, an empty
  capacitor list, a zero or negative capacitance, and a test point sitting exactly on a charge.

This repo needed no bug fix in the library: the suite passed against the shipped code.

## Tests

```bash
npm test          # node --test, 8 groups
```

## Layout

```
index.html   the page: one panel per topic
lib.js       the library (browser global, or require in Node)
test/        node:test suite against lib.js
```

## Limits

- Point charges and ideal capacitors only; no dielectrics, no fringing fields.
- Two dimensions for the multi-charge field, which is what the syllabus uses.
- No moving charges, so no magnetic effects.

## License

MIT, Copyright (c) 2026 Amer Karim. See [LICENSE](LICENSE).