export const ELEMENTS = ["Fire", "Water", "Earth", "Air"];

export const optionScores = {
  "Red 🔴": { Fire: 1 },
  "Blue 🔵": { Water: 1 },
  "Green 🟢": { Earth: 1 },
  "Yellow 🟡": { Air: 1 },

  "Space Marines ⚔️": { Fire: 1, Earth: 1 },
  "Orks 🟢": { Earth: 2 },
  "Necrons 💀": { Air: 1, Water: 1 },
  "Tyranids 🐛": { Water: 2 },

  "Frontline Tank 🛡️": { Earth: 2 },
  "Heavy Gunner 🔫": { Fire: 2 },
  "Sneaky Scout 🥷": { Air: 1, Water: 1 },
  "Psyker 🔮": { Air: 2 },

  "Chainsword 🪚": { Fire: 1, Earth: 1 },
  "Bolter 💥": { Fire: 2 },
  "Power Fist 👊": { Earth: 2 },
  "Plasma Gun ☀️": { Air: 1, Fire: 1 },

  "For the Emperor! 👑": { Fire: 1, Air: 1 },
  "WAAAGH! 🟩": { Earth: 2 },
  "Blood for the Blood God! 🩸": { Fire: 2 },
  "Knowledge is Power! 📖": { Air: 1, Water: 1 },
};

export const elementArtwork = {
  Fire: {
    title: "Whalers",
    primaryImage: "https://images.metmuseum.org/CRDImages/ep/original/DP-13360-001.jpg",
    artistDisplayName: "Joseph Mallord William Turner",
    objectDate: "ca. 1845",
  },
  Water: {
    title: "Under the Wave off Kanagawa (The Great Wave)",
    primaryImage: "https://images.metmuseum.org/CRDImages/as/original/DP141063.jpg",
    artistDisplayName: "Katsushika Hokusai",
    objectDate: "ca. 1830–32",
  },
  Earth: {
    title: "Wheat Field with Cypresses",
    primaryImage: "https://images.metmuseum.org/CRDImages/ep/original/DP-42549-001.jpg",
    artistDisplayName: "Vincent van Gogh",
    objectDate: "1889",
  },
  Air: {
    title: "Cardinal Fernando Niño de Guevara",
    primaryImage: "https://images.metmuseum.org/CRDImages/ep/original/DP-17777-001.jpg",
    artistDisplayName: "El Greco (Domenikos Theotokopoulos)",
    objectDate: "ca. 1600",
  },
};

export function emptyScores() {
  return { Fire: 0, Water: 0, Earth: 0, Air: 0 };
}
export function addAnswer(scores, answer) {
  const votes = optionScores[answer] || {};
  const next = { ...scores };
  for (const element in votes) {
    next[element] += votes[element];
  }
  return next;
}

export function computeResult(scores) {
  let winner = ELEMENTS[0];
  for (const element of ELEMENTS) {
    if (scores[element] > scores[winner]) {
      winner = element;
    }
  }
  return { element: winner, artwork: elementArtwork[winner] };
}
