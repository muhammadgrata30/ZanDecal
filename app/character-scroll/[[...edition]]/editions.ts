export const editions = [
  { slug: "offset", name: "Offset Press" },
  { slug: "apex", name: "Apex" },
  { slug: "specimen", name: "Specimen" },
  { slug: "afterimage", name: "Afterimage" },
  { slug: "overprint", name: "Overprint" },
] as const;

export type Edition = (typeof editions)[number]["slug"];
