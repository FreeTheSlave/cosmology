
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
      ["A", 200, 45],
      ["B", 200, 75],
      ["C", 165, 95],
      ["D", 235, 95],
      ["E", 145, 135],
      ["F", 255, 135],
      ["G", 160, 255],
      ["H", 240, 255],
      ["I", 180, 285],
      ["J", 220, 285],
      ["K", 200, 315],
      ["L", 200, 95]
    ],
    [
      ["A","B"], ["B","C"], ["B","D"],
      ["C","D"], ["C","E"], ["D","F"],
      ["E","F"], ["E","G"], ["F","H"],
      ["G","H"], ["G","I"], ["H","J"],
      ["I","J"], ["I","K"], ["J","K"],
      ["L","B"], ["L","I"]
    ]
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
      ["A", 850, 180],
      ["B", 930, 140],
      ["C", 1010, 180],
      ["D", 990, 260],
      ["E", 870, 260],
      ["F", 930, 340],
      ["G", 930, 400],
      ["H", 870, 420],
      ["I", 990, 420]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"],
      ["D","E"], ["E","A"],
      ["D","F"], ["E","F"],
      ["F","G"], ["G","H"], ["G","I"]
    ]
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
      ["A", 1600, 180],
      ["B", 1530, 100],
      ["C", 1460, 150],
      ["D", 1460, 260],
      ["E", 1600, 300],
      ["F", 1740, 260],
      ["G", 1740, 150],
      ["H", 1670, 100],
      ["I", 1600, 180],
      ["J", 1530, 350],
      ["K", 1600, 400],
      ["L", 1670, 350]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"],
      ["D","E"], ["E","F"], ["F","G"],
      ["G","H"], ["H","I"], ["I","A"],
      ["D","J"], ["J","K"], ["K","L"], ["L","F"]
    ]
  ),

  // 4. The Burning Quill
  makeConstellation(
    "burning-quill",
    "The Burning Quill",
    "#ff8b45",
    "Creativity, thought",
    "A quill on fire.",
    "The Burning Quill represents creativity and thought.",
    [
      ["A", 2250, 100],
      ["B", 2190, 180],
      ["C", 2230, 240],
      ["D", 2100, 390],
      ["E", 2300, 330],
      ["F", 2380, 220],
      ["G", 2310, 190],
      ["H", 2340, 100],
      ["I", 2220, 290]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"],
      ["D","E"], ["E","F"], ["F","G"],
      ["G","H"], ["C","I"], ["I","E"]
    ]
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
      // Tower of Vice
      ["A", 3000, 100],
      ["B", 3050, 138],
      ["C", 3031, 200],
      ["D", 2969, 200],
      ["E", 2950, 138],

      // Tower of Chance
      ["F", 3200, 100],
      ["G", 3250, 138],
      ["H", 3231, 200],
      ["I", 3169, 200],
      ["J", 3150, 138],

      // Tower of Time
      ["K", 3400, 100],
      ["L", 3450, 138],
      ["M", 3431, 200],
      ["N", 3369, 200],
      ["O", 3350, 138]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"], ["D","E"], ["E","A"],
      ["F","G"], ["G","H"], ["H","I"], ["I","J"], ["J","F"],
      ["K","L"], ["L","M"], ["M","N"], ["N","O"], ["O","K"]
    ]
  ),

  // 6. The Spilled Tankard
  makeConstellation(
    "spilled-tankard",
    "The Spilled Tankard",
    "#9a8065",
    "Unluck, misery, failure",
    "A tankard spilled, with liquid leaking out.",
    "The Spilled Tankard signifies unluck, misery, and failure.",
    [
      ["A", 400, 1000],
      ["B", 540, 1000],
      ["C", 540, 1140],
      ["D", 400, 1140],
      ["E", 400, 1000],
      ["F", 540, 1070],
      ["G", 640, 1070],
      ["H", 700, 1140],
      ["I", 760, 1180]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"],
      ["D","A"], ["B","F"], ["F","G"],
      ["G","H"], ["H","I"]
    ]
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
      ["A", 1100, 1000],
      ["B", 1180, 1000],
      ["C", 1170, 1080],
      ["D", 1210, 1170],
      ["E", 1200, 1320],
      ["F", 1080, 1320],
      ["G", 1070, 1170],
      ["H", 1110, 1080],
      ["I", 1110, 1190],
      ["J", 1150, 1140],
      ["K", 1190, 1200]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"],
      ["D","E"], ["E","F"], ["F","G"],
      ["G","H"], ["H","A"], ["I","J"], ["J","K"]
    ]
  ),

  // 8. The Puppet
  makeConstellation(
    "puppet",
    "The Puppet",
    "#c3a6a6",
    "Unrecorded",
    "A broken puppet with cut strings.",
    "No further symbolism has been recorded.",
    [
      ["A", 1800, 1000],
      ["B", 1800, 1120],
      ["C", 1700, 1200],
      ["D", 1900, 1200],
      ["E", 1800, 1320],
      ["F", 1680, 1450],
      ["G", 1920, 1450],
      ["H", 1800, 1500],
      ["I", 1740, 900],
      ["J", 1860, 900],
      ["K", 1600, 1050],
      ["L", 2000, 1050]
    ],
    [
      ["A","B"], ["B","C"], ["B","D"],
      ["B","E"], ["E","F"], ["E","G"],
      ["F","H"], ["G","H"],
      ["I","A"], ["J","A"],
      ["K","C"], ["L","D"]
    ]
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
      ["A", 2600, 1000],
      ["B", 2550, 850],
      ["C", 2500, 720],
      ["D", 2650, 850],
      ["E", 2720, 1000],
      ["F", 2800, 1120],
      ["G", 2670, 1170],
      ["H", 2530, 1140],
      ["I", 2450, 1250],
      ["J", 2750, 1270]
    ],
    [
      ["A","B"], ["B","C"], ["A","D"],
      ["D","E"], ["E","F"], ["F","G"],
      ["G","H"], ["H","A"], ["H","I"], ["G","J"]
    ]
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
      ["A", 3400, 1000],
      ["B", 3500, 900],
      ["C", 3650, 920],
      ["D", 3750, 1050],
      ["E", 3700, 1200],
      ["F", 3550, 1280],
      ["G", 3400, 1200],
      ["H", 3300, 1100],
      ["I", 3200, 1000],
      ["J", 3300, 900],
      ["K", 3550, 1080]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"],
      ["D","E"], ["E","F"], ["F","G"],
      ["G","H"], ["H","A"], ["H","I"],
      ["I","J"], ["J","A"], ["A","K"], ["K","D"]
    ]
  ),

  // 11. The Hyena — slightly smaller
  makeConstellation(
    "hyena",
    "The Hyena",
    "#b5a58c",
    "Unrecorded",
    "The figure of a hyena, with a sloping back and lowered head.",
    "No further symbolism has been recorded.",
    [
      ["A", 506, 2258],
      ["B", 574, 2213],
      ["C", 641, 2235],
      ["D", 686, 2303],
      ["E", 650, 2358],
      ["F", 578, 2371],
      ["G", 529, 2340],
      ["H", 475, 2394],
      ["I", 439, 2439],
      ["J", 596, 2439]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"],
      ["D","E"], ["E","F"], ["F","G"],
      ["G","A"], ["A","H"], ["H","I"], ["F","J"]
    ]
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
      ["A", 1200, 2200],
      ["B", 1100, 2050],
      ["C", 1000, 1950],
      ["D", 1200, 1950],
      ["E", 1400, 1950],
      ["F", 1300, 2050],
      ["G", 1200, 2300],
      ["H", 1100, 2400],
      ["I", 1300, 2400],
      ["J", 1000, 2500],
      ["K", 1400, 2500],
      ["L", 1200, 2600]
    ],
    [
      ["A","B"], ["B","C"], ["A","D"],
      ["A","E"], ["E","F"], ["F","A"],
      ["A","G"], ["G","H"], ["H","J"],
      ["J","L"], ["L","K"], ["K","I"], ["I","G"]
    ]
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
      ["A", 2000, 2100],
      ["B", 2150, 2050],
      ["C", 2300, 2100],
      ["D", 2400, 2250],
      ["E", 2300, 2400],
      ["F", 2150, 2450],
      ["G", 2000, 2400],
      ["H", 1900, 2250],
      ["I", 2450, 1950],
      ["J", 2600, 1900],
      ["K", 2500, 2150],
      ["L", 2650, 2250]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"],
      ["D","E"], ["E","F"], ["F","G"],
      ["G","H"], ["H","A"], ["C","I"],
      ["I","J"], ["K","L"]
    ]
  ),

  // 14. The Sleeping Toad — smaller
  makeConstellation(
    "sleeping-toad",
    "The Sleeping Toad",
    "#91a68b",
    "Unrecorded",
    "The figure of a toad resting with its limbs tucked beneath its body.",
    "No further symbolism has been recorded.",
    [
      ["A", 3209, 2312],
      ["B", 3260, 2295],
      ["C", 3311, 2312],
      ["D", 3345, 2363],
      ["E", 3311, 2414],
      ["F", 3260, 2431],
      ["G", 3209, 2414],
      ["H", 3177, 2363],
      ["I", 3160, 2295],
      ["J", 3192, 2465],
      ["K", 3328, 2465],
      ["L", 3362, 2295]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"],
      ["D","E"], ["E","F"], ["F","G"],
      ["G","H"], ["H","A"], ["A","I"],
      ["G","J"], ["E","K"], ["C","L"]
    ]
  )

];
