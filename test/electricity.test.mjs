import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const E = require("../lib.js");

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("the three ways of writing the power of a device", () => {
  close(E.powerFromVoltageCurrent(12, 2), 24);
  close(E.powerFromCurrentResistance(3, 4), 36);
  close(E.powerFromVoltageResistance(240, 60), 960);
  close(E.powerFromVoltageResistance(12, 6), E.powerFromVoltageCurrent(12, 2));
  close(E.powerFromCurrentResistance(2, 6), E.powerFromVoltageCurrent(12, 2));
});

test("energy, charge and the energy a charge carries", () => {
  close(E.energy(24, 60), 1440);
  close(E.charge(2, 60), 120);
  close(E.energyFromCharge(120, 12), 1440);
  close(E.energyFromCharge(E.charge(2, 60), 12), E.energy(24, 60));
});

test("efficiency says how much of the energy was useful", () => {
  const eff = E.efficiency(1440, 1600);
  close(eff.fraction, 0.9);
  close(eff.percent, 90);
  close(eff.wasted, 160);
  close(E.efficiency(100, 100).percent, 100);
  close(E.efficiency(0, 100).fraction, 0);
});

test("the current a device draws from a supply", () => {
  close(E.currentFromPower(2300, 230), 10);
  close(E.currentFromPower(60, 12), 5);
});

test("everything about one device", () => {
  const d = E.device(12, 2, 60);
  close(d.power, 24);
  close(d.energy, 1440);
  close(d.charge, 120);
  close(d.resistance, 6);
});

test("what is refused", () => {
  assert.throws(() => E.powerFromVoltageResistance(12, 0), /المقاومة/);
  assert.throws(() => E.energy(24, 0), /الزمن/);
  assert.throws(() => E.efficiency(2000, 1600), /أكبر من الداخلة/);
  assert.throws(() => E.efficiency(-5, 100), /سالبة/);
  assert.throws(() => E.currentFromPower(60, 0), /الجهد/);
  assert.throws(() => E.powerFromVoltageCurrent("twelve", 2), /رقم/);
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.ElectricityCalculator, "object");
  assert.equal(context.ElectricityCalculator.powerFromVoltageCurrent(12, 2), 24);
});