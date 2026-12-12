// Amer Karim Electricity Calculator - power, energy and charge in a circuit, and how much of the energy is useful (no DOM)
(function (root) {
  'use strict';

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // The three faces of the same power: V I, I squared R, and V squared over R.
  function powerFromVoltageCurrent(voltage, current) {
    return num(voltage, 'الجهد') * num(current, 'التيار');
  }

  function powerFromCurrentResistance(current, resistance) {
    var i = num(current, 'التيار');
    return i * i * positive(resistance, 'المقاومة');
  }

  function powerFromVoltageResistance(voltage, resistance) {
    var v = num(voltage, 'الجهد');
    return v * v / positive(resistance, 'المقاومة');
  }

  // The energy a power delivers over a time, in joules.
  function energy(power, seconds) {
    return num(power, 'القدرة') * positive(seconds, 'الزمن');
  }

  // The charge that passed: current times time, in coulombs.
  function charge(current, seconds) {
    return num(current, 'التيار') * positive(seconds, 'الزمن');
  }

  // The energy a charge carries across a potential difference.
  function energyFromCharge(chargeValue, voltage) {
    return num(chargeValue, 'الشحنة') * num(voltage, 'الجهد');
  }

  // How much of the energy that went in came out as something useful.
  function efficiency(useful, total) {
    var out = num(useful, 'الطاقة المفيدة');
    var all = positive(total, 'الطاقة الداخلة');
    if (out < 0) throw new Error('الطاقة المفيدة مش ممكن تكون سالبة');
    if (out > all) throw new Error('الطاقة المفيدة مش ممكن تكون أكبر من الداخلة');
    return { fraction: out / all, percent: out / all * 100, wasted: all - out };
  }

  // The current a device draws from a supply, which is what a fuse has to cover.
  function currentFromPower(power, voltage) {
    return num(power, 'القدرة') / positive(voltage, 'الجهد');
  }

  // Everything about one device on a supply, in a single answer.
  function device(voltage, current, seconds) {
    var p = powerFromVoltageCurrent(voltage, current);
    return {
      voltage: num(voltage, 'الجهد'),
      current: num(current, 'التيار'),
      power: p,
      energy: energy(p, seconds),
      charge: charge(current, seconds),
      resistance: Math.abs(num(current, 'التيار')) < 1e-15 ? null : num(voltage, 'الجهد') / num(current, 'التيار')
    };
  }

  var api = {
    powerFromVoltageCurrent: powerFromVoltageCurrent,
    powerFromCurrentResistance: powerFromCurrentResistance,
    powerFromVoltageResistance: powerFromVoltageResistance,
    energy: energy,
    charge: charge,
    energyFromCharge: energyFromCharge,
    efficiency: efficiency,
    currentFromPower: currentFromPower,
    device: device
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.ElectricityCalculator = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);