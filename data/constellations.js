
// The Forces of Erithael — Constellation Records
// Star positions use world coordinates.

function makeConstellation(id, name, color, blessing, description, lore, points, connections) {
  return {
    id,
    name,
    color,
    blessing,
    description,
    lore,
    stars: points.map(([id, x, y]) => ({ id, x, y })),
    connections
  };
}

window.ATLAS_CONSTELLATIONS = [

  // 1. Lanterna — The Lantern
  makeConstellation(
    "lanterna",
    "Lanterna — The Lantern",
    "#ffd166",
    "Insight, passage, awareness, perception, thought",
    "The lantern can be seen from late January through early March.",
    "Lanterna signifies insight, passage, awareness, perception, and thought.",
    [
      ["A", 120, 140], ["B", 200, 100], ["C", 280, 140],
      ["D", 280, 240], ["E", 120, 240], ["F", 200, 190]
    ],
    [["A","B"],["B","C"],["C","D"],["D","E"],["E","A"],["A","F"],["C","F"],["F","E"]]
  ),

  // 2. Calix — The Chalice
  makeConstellation(
    "calix",
    "Calix — The Chalice",
    "#d9c6ff",
    "Purity, virtue, reverence",
    "A chalice, its bowl held above a narrow stem and broad base.",
    "Calix represents purity, virtue, and reverence.",
    [
      ["A", 850, 180], ["B", 930, 140], ["C", 1010, 180],
      ["D", 990, 260], ["E", 870, 260], ["F", 930, 340],
      ["G", 930, 400], ["H", 870, 420], ["I", 990, 420]
    ],
    [["A","B"],["B","C"],["C","D"],["D","E"],["E","A"],["D","F"],["E","F"],["F","G"],["G","H"],["G","I"]]
  ),

  // 3. The Twin-Crowned Ram
  makeConstellation(
    "twin-crowned-ram",
    "The Twin-Crowned Ram",
    "#d6a36a",
    "Stubbornness, greed",
    "A two-headed ram, with each head bearing its own crown.",
    "The Twin-Crowned Ram signifies stubbornness and greed.",
    [
      ["A", 1600, 180], ["B", 1530, 100], ["C", 1460, 150],
      ["D", 1460, 260], ["E", 1600, 300], ["F", 1740, 260],
      ["G", 1740, 150], ["H", 1670, 100], ["I", 1600, 180],
      ["J", 1530, 350], ["K", 1600, 400], ["L", 1670, 350]
    ],
    [["A","B"],["B","C"],["C","D"],["D","E"],["E","F"],["F","G"],["G","H"],["H","I"],["I","A"],["D","J"],["J","K"],["K","L"],["L","F"]]
  ),

  // 4. The Burning Quill
  makeConstellation(
    "burning-quill",
    "The Burning Quill",
    "#ff8b45",
    "Creativity, thought",
    "A quill surrounded by the shape of rising flames.",
    "The Burning Quill represents creativity and thought.",
    [
      ["A", 2250, 100], ["B", 2190, 180], ["C", 2230, 240],
      ["D", 2100, 390], ["E", 2300, 330], ["F", 2380, 220],
      ["G", 2310, 190], ["H", 2340, 100], ["I", 2220, 290]
    ],
    [["A","B"],["B","C"],["C","D"],["D","E"],["E","F"],["F","G"],["G","H"],["C","I"],["I","E"]]
  ),

  // 5. The Three Towers
  makeConstellation(
    "three-towers",
    "The Three Towers",
    "#a6a6c8",
    "Unrecorded",
    "Three towers standing together: the Tower of Vice, the Tower of Chance, and the Tower of Time.",
    "Each tower bears its own name: Vice, Chance, and Time.",
    [
      ["A", 3000, 100], ["B", 2940, 180], ["C", 3060, 180],
      ["D", 2940, 350], ["E", 3060, 350], ["F", 3000, 420],
      ["G", 3200, 160], ["H", 3140, 240], ["I", 3260, 240],
      ["J", 3140, 410], ["K", 3260, 410],
      ["L", 3400, 80], ["M", 3340, 160], ["N", 3460, 160],
      ["O", 3340, 350], ["P", 3460, 350]
    ],
    [["A","B"],["A","C"],["B","D"],["C","E"],["D","E"],["D","F"],["E","F"],["G","H"],["G","I"],["H","J"],["I","K"],["J","K"],["L","M"],["L","N"],["M","O"],["N","P"],["O","P"]]
  ),

  // 6. The Spilled Tankard
  makeConstellation(
    "spilled-tankard",
    "The Spilled Tankard",
    "#9a8065",
    "Unluck, misery, failure",
    "A tankard lying on its side, with liquid spilling from its mouth.",
    "The Spilled Tankard signifies unluck, misery, and failure.",
    [
      ["A", 400, 1000], ["B", 540, 1000], ["C", 540, 1140],
      ["D", 400, 1140], ["E", 400, 1000], ["F", 540, 1070],
      ["G", 640, 1070], ["H", 700, 1140], ["I", 760, 1180]
    ],
    [["A","B"],["B","C"],["C","D"],["D","A"],["B","F"],["F","G"],["G","H"],["H","I"]]
  ),

  // 7. The Vial
  makeConstellation(
    "vial",
    "The Vial",
    "#75d6c3",
    "Mystery, invention, subterfuge",
    "A vial filled halfway with bubbling liquid.",
    "The Vial represents mystery, invention, and subterfuge.",
    [
      ["A", 1100, 1000], ["B", 1180, 1000], ["C", 1170, 1080],
      ["D", 1210, 1170], ["E", 1200, 1320], ["F", 1080, 1320],
      ["G", 1070, 1170], ["H", 1110, 1080],
      ["I", 1110, 1190], ["J", 1150, 1140], ["K", 1190, 1200]
    ],
    [["A","B"],["B","C"],["C","D"],["D","E"],["E","F"],["F","G"],["G","H"],["H","A"],["I","J"],["J","K"]]
  ),

  // 8. The Puppet
  makeConstellation(
    "puppet",
    "The Puppet",
    "#c3a6a6",
    "Unrecorded",
    "A broken puppet with its strings cut.",
    "No further symbolism has been recorded.",
    [
      ["A", 1800, 1000], ["B", 1800, 1120], ["C", 1700, 1200],
      ["D", 1900, 1200], ["E", 1800, 1320], ["F", 1680, 1450],
      ["G", 1920, 1450], ["H", 1800, 1500],
      ["I", 1740, 900], ["J", 1860, 900],
      ["K", 1600, 1050], ["L", 2000, 1050]
    ],
    [["A","B"],["B","C"],["B","D"],["B","E"],["E","F"],["E","G"],["F","H"],["G","H"],["I","A"],["J","A"],["K","C"],["L","D"]]
  ),

  // 9. The March Hare
  makeConstellation(
    "march-hare",
    "The March Hare",
    "#c8b58a",
    "Unrecorded",
    "The figure of a hare with long ears and powerful hind legs.",
    "No further symbolism has been recorded.",
    [
      ["A", 2600, 1000], ["B", 2550, 850], ["C", 2500, 720],
      ["D", 2650, 850], ["E", 2720, 1000], ["F", 2800, 1120],
      ["G", 2670, 1170], ["H", 2530, 1140], ["I", 2450, 1250],
      ["J", 2750, 1270]
    ],
    [["A","B"],["B","C"],["A","D"],["D","E"],["E","F"],["F","G"],["G","H"],["H","A"],["H","I"],["G","J"]]
  ),

  // 10. The Lion
  makeConstellation(
    "lion",
    "The Lion",
    "#e6a04b",
    "Unrecorded",
    "The figure of a lion, with a broad mane and curled tail.",
    "No further symbolism has been recorded.",
    [
      ["A", 3400, 1000], ["B", 3500, 900], ["C", 3650, 920],
      ["D", 3750, 1050], ["E", 3700, 1200], ["F", 3550, 1280],
      ["G", 3400, 1200], ["H", 3300, 1100], ["I", 3200, 1000],
      ["J", 3300, 900], ["K", 3550, 1080]
    ],
    [["A","B"],["B","C"],["C","D"],["D","E"],["E","F"],["F","G"],["G","H"],["H","A"],["H","I"],["I","J"],["J","A"],["A","K"],["K","D"]]
  ),

  // 11. The Hyena
  makeConstellation(
    "hyena",
    "The Hyena",
    "#b5a58c",
    "Unrecorded",
    "The figure of a hyena, with a sloping back and lowered head.",
    "No further symbolism has been recorded.",
    [
      ["A", 500, 2200], ["B", 650, 2100], ["C", 800, 2150],
      ["D", 900, 2300], ["E", 820, 2420], ["F", 680, 2450],
      ["G", 550, 2380], ["H", 430, 2500], ["I", 350, 2600],
      ["J", 720, 2600]
    ],
    [["A","B"],["B","C"],["C","D"],["D","E"],["E","F"],["F","G"],["G","A"],["A","H"],["H","I"],["F","J"]]
  ),

  // 12. The Three-Headed Cobra
  makeConstellation(
    "three-headed-cobra",
    "The Three-Headed Cobra",
    "#77b56d",
    "Unrecorded",
    "A cobra with three raised heads emerging from a single coiled body.",
    "No further symbolism has been recorded.",
    [
      ["A", 1200, 2200], ["B", 1100, 2050], ["C", 1000, 1950],
      ["D", 1200, 1950], ["E", 1400, 1950], ["F", 1300, 2050],
      ["G", 1200, 2300], ["H", 1100, 2400], ["I", 1300, 2400],
      ["J", 1000, 2500], ["K", 1400, 2500], ["L", 1200, 2600]
    ],
    [["A","B"],["B","C"],["A","D"],["A","E"],["E","F"],["F","A"],["A","G"],["G","H"],["H","J"],["J","L"],["L","K"],["K","I"],["I","G"]]
  ),

  // 13. The Beheaded Basilisk
  makeConstellation(
    "beheaded-basilisk",
    "The Beheaded Basilisk",
    "#8f9b75",
    "Unrecorded",
    "The figure of a basilisk with its head severed from its body.",
    "No further symbolism has been recorded.",
    [
      ["A", 2000, 2100], ["B", 2150, 2050], ["C", 2300, 2100],
      ["D", 2400, 2250], ["E", 2300, 2400], ["F", 2150, 2450],
      ["G", 2000, 2400], ["H", 1900, 2250],
      ["I", 2450, 1950], ["J", 2600, 1900],
      ["K", 2500, 2150], ["L", 2650, 2250]
    ],
    [["A","B"],["B","C"],["C","D"],["D","E"],["E","F"],["F","G"],["G","H"],["H","A"],["C","I"],["I","J"],["K","L"]]
  ),

  // 14. The Sleeping Toad
  makeConstellation(
    "sleeping-toad",
    "The Sleeping Toad",
    "#91a68b",
    "Unrecorded",
    "The figure of a toad resting with its limbs tucked beneath its body.",
    "No further symbolism has been recorded.",
    [
      ["A", 3200, 2200], ["B", 3350, 2150], ["C", 3500, 2200],
      ["D", 3600, 2350], ["E", 3500, 2500], ["F", 3350, 2550],
      ["G", 3200, 2500], ["H", 3100, 2350],
      ["I", 3050, 2150], ["J", 3150, 2650],
      ["K", 3550, 2650], ["L", 3650, 2150]
    ],
    [["A","B"],["B","C"],["C","D"],["D","E"],["E","F"],["F","G"],["G","H"],["H","A"],["A","I"],["G","J"],["E","K"],["C","L"]]
  )

];
