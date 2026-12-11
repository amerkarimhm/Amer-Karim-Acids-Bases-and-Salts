import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const S = require("../lib.js");

test("the formula from the two ions", () => {
  assert.equal(S.saltFormula("Na", 1, "Cl", -1), "NaCl");
  assert.equal(S.saltFormula("Ca", 2, "Cl", -1), "CaCl2", "a single atom ion takes no brackets");
  assert.equal(S.saltFormula("Na", 1, "SO4", -2), "Na2SO4");
  assert.equal(S.saltFormula("Al", 3, "SO4", -2), "Al2(SO4)3", "a polyatomic ion takes brackets");
  assert.equal(S.saltFormula("Ca", 2, "NO3", -1), "Ca(NO3)2");
  assert.equal(S.saltFormula("NH4", 1, "NO3", -1), "NH4NO3", "the ammonium ion needs no bracket on its own");
  assert.equal(S.saltFormula("Fe", 3, "OH", -1), "Fe(OH)3", "the hydroxide ion needs a bracket");
  assert.equal(S.saltFormula("NH4", 1, "SO4", -2), "(NH4)2SO4", "and so does ammonium when there are two of it");
  assert.throws(() => S.saltFormula("", 1, "Cl", -1), /اكتب رمز/);
  assert.throws(() => S.saltFormula("Na", 0, "Cl", -1), /مينفعش تكون صفر/);
});

test("acid plus base gives the salt and water", () => {
  const salt = S.neutralise("HCl", "NaOH");
  assert.equal(salt.salt, "NaCl");
  assert.equal(salt.name, "sodium chloride");
  assert.equal(salt.water, true);
  assert.equal(S.neutralise("H2SO4", "NaOH").salt, "Na2SO4");
  assert.equal(S.neutralise("H2SO4", "NaOH").name, "sodium sulfate");
  assert.equal(S.neutralise("HNO3", "Ca(OH)2").salt, "Ca(NO3)2");
  assert.equal(S.neutralise("H3PO4", "KOH").salt, "K3PO4");
  assert.throws(() => S.neutralise("HF", "NaOH"), /مش عندي حمض/);
  assert.throws(() => S.neutralise("HCl", "LiOH"), /مش عندي قاعدة/);
});

test("how each salt has to be made", () => {
  assert.equal(S.preparation("BaSO4", "NaOH").method, "precipitation");
  assert.equal(S.preparation("AgCl").method, "precipitation");
  assert.equal(S.preparation("NaCl", "NaOH").method, "titration");
  assert.equal(S.preparation("KNO3", "KOH").method, "titration");
  assert.equal(S.preparation("NH4NO3", "NH3").method, "titration");
  assert.equal(S.preparation("CuSO4", "CuO").method, "excess solid");
  assert.match(S.preparation("CuSO4", "CuO").why, /زيادة/);
  assert.match(S.preparation("BaSO4").why, /مش بيذوب/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.AcidsBasesSalts, "object");
  assert.equal(context.AcidsBasesSalts.neutralise("HCl", "NaOH").salt, "NaCl");
});