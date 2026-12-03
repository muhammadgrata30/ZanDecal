export const lapisVisuals = [
  { id: "roll", name: "Gulungan Vinyl", dimension: "3D" },
  { id: "layers", name: "Lapisan Decal", dimension: "3D" },
  { id: "prism", name: "Prisma Wrap", dimension: "3D" },
  { id: "contour", name: "Garis Potong", dimension: "2D" },
  { id: "stripe", name: "Striping Balap", dimension: "2D" },
  { id: "register", name: "Tanda Register", dimension: "2D" },
  { id: "fin", name: "Sirip Aero", dimension: "3D" },
  { id: "coil", name: "Spiral Transfer", dimension: "3D" },
  { id: "laps", name: "Jalur Sirkuit", dimension: "2D" },
  { id: "halftone", name: "Raster Cetak", dimension: "2D" },
] as const;

export const lapisHeadlines = [
  { id: "stamp", name: "Cap Cetak" },
  { id: "split", name: "Potong Silang" },
  { id: "echo", name: "Bayang Tinta" },
  { id: "editorial", name: "Editorial" },
  { id: "index", name: "Indeks Lapis" },
] as const;

export const lapisMotions = [
  { id: "rise", name: "Naik Berlapis" },
  { id: "slide", name: "Geser Silang" },
  { id: "wipe", name: "Sapuan Tinta" },
  { id: "fold", name: "Buka Lipatan" },
  { id: "focus", name: "Tarik Fokus" },
] as const;

export type LapisVisual = (typeof lapisVisuals)[number]["id"];
export type LapisHeadline = (typeof lapisHeadlines)[number]["id"];
export const lapisFolds = [
  { id: "fold", name: "Engsel Vinyl" },
  { id: "reverse-fold", name: "Lipatan Ganda" },
  { id: "edge-fold", name: "Sirip Cetak" },
  { id: "solid-fold", name: "Huruf Timbul" },
  { id: "cascade-fold", name: "Lipatan Beruntun" },
] as const;

export const studioFolds = [
  { id: "bevel-fold", name: "Tepi Serong" },
  { id: "sheet-fold", name: "Selubung Vinyl" },
  { id: "twin-fold", name: "Engsel Kembar" },
  { id: "die-fold", name: "Cetak Timbul" },
  { id: "fan-fold", name: "Kipas Panel" },
  { id: "cross-fin", name: "Sirip Silang" },
] as const;

export const lapisInks = [
  { id: "carbon", name: "Karbon" },
  { id: "lavender", name: "Lavender" },
  { id: "cyan", name: "Cyan" },
  { id: "pink", name: "Pink" },
] as const;

export const serviceDesigns = [
  { id: "atelier", name: "Atelier" },
  { id: "race", name: "Lintasan" },
  { id: "spec", name: "Lembar Spesifikasi" },
  { id: "poster", name: "Poster" },
  { id: "index", name: "Indeks" },
] as const;

export const serviceKeys = ["cutting", "livery", "armada", "wrap"] as const;
export type LapisMotion = (typeof lapisMotions | typeof lapisFolds | typeof studioFolds)[number]["id"];
export type LapisInk = (typeof lapisInks)[number]["id"];
export type ServiceDesign = (typeof serviceDesigns)[number]["id"];
export type ServiceChoice = { visual: LapisVisual; design: ServiceDesign };
