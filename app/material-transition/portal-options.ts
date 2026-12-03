export const portalOptions = [
  ["portal-o", "Portal O"],
  ["die-cut", "Lubang Die-Cut"],
  ["registration", "Register Ganda"],
  ["lens", "Lensa Vinyl"],
  ["fold-map", "Lipatan Panel"],
] as const;

export type PortalEffect = (typeof portalOptions)[number][0];
