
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
      ["A", 2351, 1451],
      ["B", 2351, 1481],
      ["C", 2316, 1501],
      ["D", 2386, 1501],
      ["E", 2296, 1541],
      ["F", 2406, 1541],
      ["G", 2311, 1661],
      ["H", 2391, 1661],
      ["I", 2331, 1691],
      ["J", 2371, 1691],
      ["K", 2351, 1721],
      ["L", 2351, 1501]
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
      ["A", 3621, 2733],
      ["B", 3701, 2693],
      ["C", 3781, 2733],
      ["D", 3761, 2813],
      ["E", 3641, 2813],
      ["F", 3701, 2893],
      ["G", 3701, 2953],
      ["H", 3641, 2973],
      ["I", 3761, 2973]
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
      ["A", 4372, 1037],
      ["B", 4302, 957],
      ["C", 4232, 1007],
      ["D", 4232, 1117],
      ["E", 4372, 1157],
      ["F", 4512, 1117],
      ["G", 4512, 1007],
      ["H", 4442, 957],
      ["I", 4372, 1037],
      ["J", 4302, 1207],
      ["K", 4372, 1257],
      ["L", 4442, 1207]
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
      ["A", 3281, 3116],
      ["B", 3221, 3196],
      ["C", 3261, 3256],
      ["D", 3131, 3406],
      ["E", 3331, 3346],
      ["F", 3411, 3236],
      ["G", 3341, 3206],
      ["H", 3371, 3116],
      ["I", 3251, 3306]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"],
      ["D","E"], ["E","F"], ["F","G"],
      ["G","H"], ["C","I"], ["I","E"]
    ]
  ),

  // 5. The Three Towers — elongated pentagons
  makeConstellation(
    "three-towers",
    "The Three Towers",
    "#a6a6c8",
    "Unrecorded",
    "Three elongated pentagonal towers standing together: the Tower of Vice, the Tower of Chance, and the Tower of Time.",
    "Each tower bears its own name: Vice, Chance, and Time.",
    [
      // Tower of Vice
      ["A", 3183, 572],
      ["B", 3248, 627],
      ["C", 3226, 832],
      ["D", 3140, 832],
      ["E", 3118, 627],

      // Tower of Chance
      ["F", 3373, 572],
      ["G", 3438, 627],
      ["H", 3416, 832],
      ["I", 3330, 832],
      ["J", 3308, 627],

      // Tower of Time
      ["K", 3563, 572],
      ["L", 3628, 627],
      ["M", 3606, 832],
      ["N", 3520, 832],
      ["O", 3498, 627]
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
      ["A", 557, 2341],
      ["B", 697, 2341],
      ["C", 697, 2481],
      ["D", 557, 2481],
      ["E", 557, 2341],
      ["F", 697, 2411],
      ["G", 797, 2411],
      ["H", 857, 2481],
      ["I", 917, 2521]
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
      ["A", 917, 2892],
      ["B", 997, 2892],
      ["C", 987, 2972],
      ["D", 1027, 3062],
      ["E", 1017, 3212],
      ["F", 897, 3212],
      ["G", 887, 3062],
      ["H", 927, 2972],
      ["I", 927, 3082],
      ["J", 967, 3032],
      ["K", 1007, 3092]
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
      ["A", 3606, 1878],
      ["B", 3606, 1998],
      ["C", 3506, 2078],
      ["D", 3706, 2078],
      ["E", 3606, 2198],
      ["F", 3486, 2328],
      ["G", 3726, 2328],
      ["H", 3606, 2378],
      ["I", 3546, 1778],
      ["J", 3666, 1778],
      ["K", 3406, 1928],
      ["L", 3806, 1928]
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
      ["A", 795, 1413],
      ["B", 745, 1263],
      ["C", 695, 1133],
      ["D", 845, 1263],
      ["E", 915, 1413],
      ["F", 995, 1533],
      ["G", 865, 1583],
      ["H", 725, 1553],
      ["I", 645, 1663],
      ["J", 945, 1683]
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
      ["A", 1854, 2526],
      ["B", 1954, 2426],
      ["C", 2104, 2446],
      ["D", 2204, 2576],
      ["E", 2154, 2726],
      ["F", 2004, 2806],
      ["G", 1854, 2726],
      ["H", 1754, 2626],
      ["I", 1654, 2526],
      ["J", 1754, 2426],
      ["K", 2004, 2606]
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
      ["A", 1257, 1153],
      ["B", 1325, 1108],
      ["C", 1392, 1130],
      ["D", 1437, 1198],
      ["E", 1401, 1253],
      ["F", 1329, 1266],
      ["G", 1280, 1235],
      ["H", 1226, 1289],
      ["I", 1190, 1334],
      ["J", 1347, 1334]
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
      ["A", 1161, 488],
      ["B", 1061, 338],
      ["C", 961, 238],
      ["D", 1161, 238],
      ["E", 1361, 238],
      ["F", 1261, 338],
      ["G", 1161, 588],
      ["H", 1061, 688],
      ["I", 1261, 688],
      ["J", 961, 788],
      ["K", 1361, 788],
      ["L", 1161, 888]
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
      ["A", 2167, 849],
      ["B", 2317, 799],
      ["C", 2467, 849],
      ["D", 2567, 999],
      ["E", 2467, 1149],
      ["F", 2317, 1199],
      ["G", 2167, 1149],
      ["H", 2067, 999],
      ["I", 2617, 699],
      ["J", 2767, 649],
      ["K", 2667, 899],
      ["L", 2817, 999]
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
      ["A", 2952, 2746],
      ["B", 3003, 2729],
      ["C", 3054, 2746],
      ["D", 3088, 2797],
      ["E", 3054, 2848],
      ["F", 3003, 2865],
      ["G", 2952, 2848],
      ["H", 2920, 2797],
      ["I", 2903, 2729],
      ["J", 2935, 2899],
      ["K", 3071, 2899],
      ["L", 3105, 2729]
    ],
    [
      ["A","B"], ["B","C"], ["C","D"],
      ["D","E"], ["E","F"], ["F","G"],
      ["G","H"], ["H","A"], ["A","I"],
      ["G","J"], ["E","K"], ["C","L"]
    ]
  )

];
