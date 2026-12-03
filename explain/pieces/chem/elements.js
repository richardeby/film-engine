/* explain/pieces/chem/elements.js: the 118 elements for EXPLAIN.periodicTable (written by Claude, 2026-11-26,
   because Codex's content filter blocked this list). Each record: {z, symbol, name, category}. Names are the US
   spellings (aluminum, cesium, sulfur). Categories follow a common convention: La-Lu are lanthanides and Ac-Lr
   actinides (group 3 holds placeholders in the main table); 113-118 are 'unknown', since their chemistry is only
   predicted. Metalloids: B, Si, Ge, As, Sb, Te. At is listed with the halogens and Po with the post-transition metals,
   as most charts do. */
(function () {
  'use strict';
  const EX = window.EXPLAIN = window.EXPLAIN || {};
  const T = 'transition', L = 'lanthanide', A = 'actinide', U = 'unknown';
  const rows = [
    [1, 'H', 'Hydrogen', 'nonmetal'], [2, 'He', 'Helium', 'noble'], [3, 'Li', 'Lithium', 'alkali'],
    [4, 'Be', 'Beryllium', 'alkaline'], [5, 'B', 'Boron', 'metalloid'], [6, 'C', 'Carbon', 'nonmetal'],
    [7, 'N', 'Nitrogen', 'nonmetal'], [8, 'O', 'Oxygen', 'nonmetal'], [9, 'F', 'Fluorine', 'halogen'],
    [10, 'Ne', 'Neon', 'noble'], [11, 'Na', 'Sodium', 'alkali'], [12, 'Mg', 'Magnesium', 'alkaline'],
    [13, 'Al', 'Aluminum', 'postTransition'], [14, 'Si', 'Silicon', 'metalloid'], [15, 'P', 'Phosphorus', 'nonmetal'],
    [16, 'S', 'Sulfur', 'nonmetal'], [17, 'Cl', 'Chlorine', 'halogen'], [18, 'Ar', 'Argon', 'noble'],
    [19, 'K', 'Potassium', 'alkali'], [20, 'Ca', 'Calcium', 'alkaline'], [21, 'Sc', 'Scandium', T],
    [22, 'Ti', 'Titanium', T], [23, 'V', 'Vanadium', T], [24, 'Cr', 'Chromium', T], [25, 'Mn', 'Manganese', T],
    [26, 'Fe', 'Iron', T], [27, 'Co', 'Cobalt', T], [28, 'Ni', 'Nickel', T], [29, 'Cu', 'Copper', T],
    [30, 'Zn', 'Zinc', T], [31, 'Ga', 'Gallium', 'postTransition'], [32, 'Ge', 'Germanium', 'metalloid'],
    [33, 'As', 'Arsenic', 'metalloid'], [34, 'Se', 'Selenium', 'nonmetal'], [35, 'Br', 'Bromine', 'halogen'],
    [36, 'Kr', 'Krypton', 'noble'], [37, 'Rb', 'Rubidium', 'alkali'], [38, 'Sr', 'Strontium', 'alkaline'],
    [39, 'Y', 'Yttrium', T], [40, 'Zr', 'Zirconium', T], [41, 'Nb', 'Niobium', T], [42, 'Mo', 'Molybdenum', T],
    [43, 'Tc', 'Technetium', T], [44, 'Ru', 'Ruthenium', T], [45, 'Rh', 'Rhodium', T], [46, 'Pd', 'Palladium', T],
    [47, 'Ag', 'Silver', T], [48, 'Cd', 'Cadmium', T], [49, 'In', 'Indium', 'postTransition'],
    [50, 'Sn', 'Tin', 'postTransition'], [51, 'Sb', 'Antimony', 'metalloid'], [52, 'Te', 'Tellurium', 'metalloid'],
    [53, 'I', 'Iodine', 'halogen'], [54, 'Xe', 'Xenon', 'noble'], [55, 'Cs', 'Cesium', 'alkali'],
    [56, 'Ba', 'Barium', 'alkaline'], [57, 'La', 'Lanthanum', L], [58, 'Ce', 'Cerium', L],
    [59, 'Pr', 'Praseodymium', L], [60, 'Nd', 'Neodymium', L], [61, 'Pm', 'Promethium', L],
    [62, 'Sm', 'Samarium', L], [63, 'Eu', 'Europium', L], [64, 'Gd', 'Gadolinium', L], [65, 'Tb', 'Terbium', L],
    [66, 'Dy', 'Dysprosium', L], [67, 'Ho', 'Holmium', L], [68, 'Er', 'Erbium', L], [69, 'Tm', 'Thulium', L],
    [70, 'Yb', 'Ytterbium', L], [71, 'Lu', 'Lutetium', L], [72, 'Hf', 'Hafnium', T], [73, 'Ta', 'Tantalum', T],
    [74, 'W', 'Tungsten', T], [75, 'Re', 'Rhenium', T], [76, 'Os', 'Osmium', T], [77, 'Ir', 'Iridium', T],
    [78, 'Pt', 'Platinum', T], [79, 'Au', 'Gold', T], [80, 'Hg', 'Mercury', T],
    [81, 'Tl', 'Thallium', 'postTransition'], [82, 'Pb', 'Lead', 'postTransition'],
    [83, 'Bi', 'Bismuth', 'postTransition'], [84, 'Po', 'Polonium', 'postTransition'],
    [85, 'At', 'Astatine', 'halogen'], [86, 'Rn', 'Radon', 'noble'], [87, 'Fr', 'Francium', 'alkali'],
    [88, 'Ra', 'Radium', 'alkaline'], [89, 'Ac', 'Actinium', A], [90, 'Th', 'Thorium', A],
    [91, 'Pa', 'Protactinium', A], [92, 'U', 'Uranium', A], [93, 'Np', 'Neptunium', A], [94, 'Pu', 'Plutonium', A],
    [95, 'Am', 'Americium', A], [96, 'Cm', 'Curium', A], [97, 'Bk', 'Berkelium', A], [98, 'Cf', 'Californium', A],
    [99, 'Es', 'Einsteinium', A], [100, 'Fm', 'Fermium', A], [101, 'Md', 'Mendelevium', A],
    [102, 'No', 'Nobelium', A], [103, 'Lr', 'Lawrencium', A], [104, 'Rf', 'Rutherfordium', T],
    [105, 'Db', 'Dubnium', T], [106, 'Sg', 'Seaborgium', T], [107, 'Bh', 'Bohrium', T], [108, 'Hs', 'Hassium', T],
    [109, 'Mt', 'Meitnerium', T], [110, 'Ds', 'Darmstadtium', T], [111, 'Rg', 'Roentgenium', T],
    [112, 'Cn', 'Copernicium', T], [113, 'Nh', 'Nihonium', U], [114, 'Fl', 'Flerovium', U],
    [115, 'Mc', 'Moscovium', U], [116, 'Lv', 'Livermorium', U], [117, 'Ts', 'Tennessine', U],
    [118, 'Og', 'Oganesson', U],
  ];
  EX.chemElements = rows.map(([z, symbol, name, category]) => ({ z, symbol, name, category }));
})();
