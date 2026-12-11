# Amer Karim - Acids, Bases and Salts

The acids, bases and salts chapter of the Thanawiya chemistry course as a working page: what salt an
acid and a base make, the formula a pair of ions gives, and which of the three lab methods that salt
needs.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **Acid plus base**: the cation comes from the base and the anion from the acid, so hydrochloric acid
  with sodium hydroxide gives sodium chloride and water, sulfuric acid with sodium hydroxide gives sodium
  sulfate, and phosphoric acid with potassium hydroxide gives potassium phosphate.
- **The formula from two ions**: the smallest whole numbers that cancel the charges, with brackets for a
  polyatomic ion that is needed more than once, so Al3+ with SO4 2- gives Al2(SO4)3 and Ca2+ with NO3-
  gives Ca(NO3)2. The hydroxide and ammonium ions are bracketed too, which a plain length test would have
  got wrong: Fe3+ with OH- is Fe(OH)3, not FeOH3.
- **The preparation method**: a salt that does not dissolve in water is made by mixing two solutions and
  filtering the precipitate; a soluble sodium, potassium or ammonium salt is made by titration and then
  evaporation; a soluble salt of an insoluble base or metal is made by adding an excess of the solid and
  filtering it off. Each answer comes with the reason in words.
- Refusals: an acid or base that is not in the course table, a missing ion symbol, and a charge of zero.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module and asserts the global the page
calls exists.

## Files

- `lib.js` - the ion tables and every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/acids-bases-salts.test.mjs` - the suite.

## License

MIT, Amer Karim.