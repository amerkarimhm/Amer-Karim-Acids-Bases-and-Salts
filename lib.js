// Amer Karim Acids Bases and Salts - the salt two reactants make, its formula, and how it is prepared (no DOM)
(function (root) {
  'use strict';

  // The ions of the acids and bases the course uses, with the names the salt takes.
  var ACIDS = {
    'HCl': { name: 'hydrochloric acid', cation: 'H', cationName: 'hydrogen', anion: 'Cl', anionCharge: -1, anionName: 'chloride' },
    'HNO3': { name: 'nitric acid', cation: 'H', cationName: 'hydrogen', anion: 'NO3', anionCharge: -1, anionName: 'nitrate' },
    'H2SO4': { name: 'sulfuric acid', cation: 'H', cationName: 'hydrogen', anion: 'SO4', anionCharge: -2, anionName: 'sulfate' },
    'H3PO4': { name: 'phosphoric acid', cation: 'H', cationName: 'hydrogen', anion: 'PO4', anionCharge: -3, anionName: 'phosphate' },
    'CH3COOH': { name: 'ethanoic acid', cation: 'H', cationName: 'hydrogen', anion: 'CH3COO', anionCharge: -1, anionName: 'ethanoate' },
    'H2CO3': { name: 'carbonic acid', cation: 'H', cationName: 'hydrogen', anion: 'CO3', anionCharge: -2, anionName: 'carbonate' }
  };

  var BASES = {
    'NaOH': { name: 'sodium hydroxide', cation: 'Na', cationCharge: 1, cationName: 'sodium', soluble: true },
    'KOH': { name: 'potassium hydroxide', cation: 'K', cationCharge: 1, cationName: 'potassium', soluble: true },
    'NH3': { name: 'ammonia', cation: 'NH4', cationCharge: 1, cationName: 'ammonium', soluble: true },
    'Ca(OH)2': { name: 'calcium hydroxide', cation: 'Ca', cationCharge: 2, cationName: 'calcium', soluble: false },
    'Mg(OH)2': { name: 'magnesium hydroxide', cation: 'Mg', cationCharge: 2, cationName: 'magnesium', soluble: false },
    'CuO': { name: 'copper two oxide', cation: 'Cu', cationCharge: 2, cationName: 'copper two', soluble: false },
    'Cu(OH)2': { name: 'copper two hydroxide', cation: 'Cu', cationCharge: 2, cationName: 'copper two', soluble: false },
    'ZnO': { name: 'zinc oxide', cation: 'Zn', cationCharge: 2, cationName: 'zinc', soluble: false }
  };

  // Salts that do not dissolve in water, which decides how they have to be made.
  var INSOLUBLE = ['BaSO4', 'PbSO4', 'CaSO4', 'AgCl', 'PbCl2', 'BaCO3', 'CaCO3', 'PbCO3', 'CuCO3'];

  function lookup(table, key, what) {
    var k = String(key === undefined || key === null ? '' : key).replace(/\s+/g, '');
    if (!(k in table)) throw new Error('مش عندي ' + what + ' بالاسم ده: ' + key);
    return { key: k, data: table[k] };
  }

  function gcd(a, b) {
    while (b) { var t = a % b; a = b; b = t; }
    return a;
  }

  // The smallest whole numbers that make the charges cancel: Na+ with SO4 2- gives Na2SO4,
  // Al3+ with SO4 2- gives Al2(SO4)3.
  function balance(cationCharge, anionCharge) {
    var c = Math.abs(cationCharge), a = Math.abs(anionCharge);
    if (c === 0 || a === 0) throw new Error('الشحنة مينفعش تكون صفر');
    var g = gcd(c, a);
    return { cationCount: a / g, anionCount: c / g };
  }

  // A polyatomic ion needs brackets when more than one of it is needed: Ca(NO3)2, Al2(SO4)3.
  function part(symbol, count, polyatomic) {
    if (count === 1) return symbol;
    return polyatomic ? '(' + symbol + ')' + count : symbol + count;
  }

  // The ions built from more than one atom, which need brackets when more than one is needed.
  var POLYATOMIC = ['OH', 'NO3', 'SO4', 'SO3', 'CO3', 'HCO3', 'PO4', 'CH3COO', 'MnO4', 'CrO4', 'Cr2O7', 'NH4'];

  function saltFormula(cationSymbol, cationCharge, anionSymbol, anionCharge) {
    var c = String(cationSymbol), a = String(anionSymbol);
    if (!c || !a) throw new Error('اكتب رمز الكاتيون والأنيون');
    var n = balance(Number(cationCharge), Number(anionCharge));
    return part(c, n.cationCount, POLYATOMIC.indexOf(c) >= 0) + part(a, n.anionCount, POLYATOMIC.indexOf(a) >= 0);
  }

  // Acid plus base: the salt it makes, its formula and the water that goes with it.
  function neutralise(acid, base) {
    var a = lookup(ACIDS, acid, 'حمض');
    var b = lookup(BASES, base, 'قاعدة');
    var formula = saltFormula(b.data.cation, b.data.cationCharge, a.data.anion, a.data.anionCharge);
    return {
      acid: a.data.name,
      base: b.data.name,
      salt: formula,
      name: b.data.cationName + ' ' + a.data.anionName,
      water: true
    };
  }

  // How that salt has to be made in the lab.
  function preparation(saltFormulaText, base) {
    var f = String(saltFormulaText).replace(/\s+/g, '');
    if (INSOLUBLE.indexOf(f) >= 0) {
      return { method: 'precipitation', why: 'الملح ده مش بيذوب في الماء، فبيتحضر بخلط محلولين وترشيح الراسب' };
    }
    if (f.indexOf('Na') === 0 || f.indexOf('K') === 0 || f.indexOf('NH4') === 0) {
      return { method: 'titration', why: 'الملح ده بيذوب وفيه صوديوم أو بوتاسيوم أو أمونيوم، فبيتحضر بالمعايرة وبعدين التبخير' };
    }
    var b = base ? lookup(BASES, base, 'قاعدة') : null;
    if (b && b.data.soluble === false) {
      return { method: 'excess solid', why: 'القاعدة مش بتذوب، فبنحط زيادة منها على الحمض ونرشح الزيادة' };
    }
    return { method: 'excess solid', why: 'بنحط زيادة من الفلز أو الأكسيد على الحمض ونرشح الزيادة' };
  }

  var api = {
    ACIDS: Object.keys(ACIDS),
    BASES: Object.keys(BASES),
    INSOLUBLE: INSOLUBLE,
    saltFormula: saltFormula,
    neutralise: neutralise,
    preparation: preparation
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.AcidsBasesSalts = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);