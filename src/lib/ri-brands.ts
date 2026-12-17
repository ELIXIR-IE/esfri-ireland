/*
 * Look of each infrastructure's section on the People page.
 *
 * Logos are the official files. Colours are sampled from each infrastructure's
 * own logo or website (checked 2026-12-17). Motifs are our own drawings, not
 * official artwork. An infrastructure with no entry here gets IENN green and
 * its logo from esfris.yaml, so adding a person never needs a brand first.
 *
 *   panel  - background of the brand panel, dark enough for white text
 *   accent - highlights on the panel and on the cards
 *   tint   - light mode background of the whole section
 */
export interface RiBrand {
  logo?: string;
  logoOnDark?: boolean; // the official logo is white only
  panel: string;
  accent: string;
  tint: string;
  motif: string;
}

const svg = (body: string) =>
  `<svg viewBox="0 0 240 240" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const path = (points: [number, number][]) =>
  `<path d="M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}"/>`;
const dot = (x: number, y: number, r: number) =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="currentColor" stroke="none"/>`;

// DARIAH: five petals
const petals = svg(
  range(5)
    .map((i) => `<path transform="rotate(${i * 72} 120 120)" d="M120 98C84 74 88 30 120 14C152 30 156 74 120 98Z"/>`)
    .join("") + dot(120, 120, 9)
);

// ELIXIR: double helix
const strand = (phase: number) =>
  range(61).map((i): [number, number] => [120 + 52 * Math.sin(i / 8 + phase), i * 4]);
const helix = svg(
  `<g transform="rotate(28 120 120)">${path(strand(0))}${path(strand(Math.PI))}${range(15)
    .map((i) => {
      const a = strand(0)[i * 4 + 2];
      const b = strand(Math.PI)[i * 4 + 2];
      return path([a, b]) + dot(a[0], a[1], 5) + dot(b[0], b[1], 5);
    })
    .join("")}</g>`
);

// EMSO: currents above a cabled sea floor observatory
const seafloor = svg(
  range(4)
    .map((i) => `<path d="M0 ${40 + i * 26}C50 ${10 + i * 26} 80 ${70 + i * 26} 130 ${38 + i * 26}S210 ${20 + i * 26} 240 ${44 + i * 26}"/>`)
    .join("") +
    `<path d="M0 206H50L84 180H142L176 206H240M84 180V156M142 180V148"/>` +
    dot(84, 152, 7) + dot(142, 144, 7) + dot(50, 206, 7) + dot(176, 206, 7)
);

// Euro-Argo: floats diving and surfacing
const float = (x: number, y: number) =>
  `<rect x="${x - 7}" y="${y}" width="14" height="44" rx="7"/><path d="M${x} ${y}V${y - 20}"/>`;
const floats = svg(
  `<path d="M0 50Q15 40 30 50T60 50T90 50T120 50T150 50T180 50T210 50T240 50"/>` +
    `<path stroke-dasharray="2 10" d="M44 96V150Q44 170 64 170H100Q116 170 118 190L124 214Q130 226 136 210L190 92"/>` +
    float(44, 44) + float(194, 44) + float(100, 148)
);

// ISSDA: survey responses as a dot chart
const heights = [3, 5, 4, 7, 9, 8, 6, 10, 7, 4, 5, 2];
const dots = svg(
  heights.map((h, x) => range(h).map((y) => dot(16 + x * 19, 226 - y * 20, 6)).join("")).join("")
);

// MARINERG-i: wind turbine over waves
const turbine = svg(
  `<path d="M150 88L144 184M150 88L156 184"/>` +
    range(3)
      .map((i) => `<path transform="rotate(${i * 120 + 20} 150 84)" d="M150 78C140 56 144 26 150 8C156 26 158 56 150 78Z"/>`)
      .join("") +
    dot(150, 84, 6) +
    range(3)
      .map((i) => `<path d="M0 ${186 + i * 20}Q20 ${172 + i * 20} 40 ${186 + i * 20}T80 ${186 + i * 20}T120 ${186 + i * 20}T160 ${186 + i * 20}T200 ${186 + i * 20}T240 ${186 + i * 20}"/>`)
      .join("")
);

const network = svg(
  `<path d="M60 70L130 40L190 100L150 180L70 160ZM130 40L150 180"/>` +
    dot(60, 70, 9) + dot(130, 40, 9) + dot(190, 100, 9) + dot(150, 180, 9) + dot(70, 160, 9)
);

export const DEFAULT_BRAND: RiBrand = {
  panel: "#0f5132",
  accent: "#1fae70",
  tint: "#edf3ef",
  motif: network,
};

// Keyed by `id` in esfris.yaml
export const RI_BRANDS: Record<string, RiBrand> = {
  "dariah-eric": {
    logo: "img/logos/panels/dariah-ie.png", // dariah.ie site header
    panel: "#17659f",
    accent: "#61bfcc",
    tint: "#e6f3f7",
    motif: petals,
  },
  elixir: {
    logo: "img/logos/panels/elixir.png", // elixir-ireland.ie
    panel: "#023452",
    accent: "#ff7600",
    tint: "#fff0e3",
    motif: helix,
  },
  "emso-eric": {
    logo: "img/logos/panels/emso-eric.png", // emso.eu/brand
    panel: "#3e711c",
    accent: "#8ebf3f",
    tint: "#eef6e4",
    motif: seafloor,
  },
  "euro-argo-eric": {
    logo: "img/logos/euro-argo-eric.png",
    logoOnDark: true,
    panel: "#093564",
    accent: "#1a75ae",
    tint: "#e3edf8",
    motif: floats,
  },
  "cessda-eric": {
    logo: "img/logos/panels/issda.png", // ucd.ie/issda
    panel: "#3d3d42",
    accent: "#c11e2e",
    tint: "#f6eeee",
    motif: dots,
  },
  "marinerg-i": {
    logo: "img/logos/marinerg-i.svg",
    logoOnDark: true,
    panel: "#2c3d51",
    accent: "#689946",
    tint: "#ebf0ea",
    motif: turbine,
  },
};
