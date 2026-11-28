/* The KU Brand Center palette: plain role names and their tokens. */
export type Swatch = { id: string; name: string; hex: string; token?: string };

export const PALETTE: Swatch[] = [
  { id: "white", name: "White", hex: "#ffffff" },
  { id: "text", name: "Text gray", hex: "#333333", token: "--ku-text" },
  { id: "blue", name: "Kansas Blue", hex: "#0051ba", token: "--ku-blue" },
  { id: "crimson", name: "Crimson", hex: "#e8000d", token: "--ku-crimson" },
  { id: "night", name: "Night", hex: "#003459", token: "--ku-night" },
  { id: "lake", name: "Lake", hex: "#2767ff", token: "--ku-lake" },
  { id: "sky", name: "Sky", hex: "#73cbf2", token: "--ku-sky" },
  { id: "fog", name: "Fog", hex: "#8e9fbc", token: "--ku-fog" },
  { id: "steam", name: "Steam", hex: "#dde5ed", token: "--ku-steam" },
  { id: "fire", name: "Fire", hex: "#ff3042", token: "--ku-fire" },
  { id: "brick", name: "Brick", hex: "#971b2f", token: "--ku-brick" },
  { id: "wheat", name: "Wheat", hex: "#f2a900", token: "--ku-wheat" },
  { id: "terra", name: "Terra Cotta", hex: "#c66e4e", token: "--ku-terra" },
  { id: "tallgrass", name: "Tallgrass", hex: "#be9a79", token: "--ku-tallgrass" },
  { id: "limestone", name: "Limestone", hex: "#d7d2cb", token: "--ku-limestone" },
  { id: "yellow", name: "Jayhawk Yellow", hex: "#ffc82d", token: "--ku-yellow" },
  { id: "gray", name: "Signature Gray", hex: "#85898a", token: "--ku-gray" },
];
