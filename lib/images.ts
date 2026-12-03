import registry from "./images.json";

export type ImageMeta = { kind: "person" | "scene"; ratio: string; alt: string; prompt?: string; pos?: string; have?: boolean };

export function imageMeta(key: string): ImageMeta {
  return (registry as Record<string, ImageMeta>)[key] ?? { kind: "scene", ratio: "4/3", alt: "", prompt: "" };
}
/** Use the supplied visual assets for all photo slots, while preserving the project's image-key API. */
const fallbacks: Record<string, string> = {
  "hero-advocate": "user-supplied/advocate-portrait-reference",
  "advocate-portrait": "user-supplied/advocate-portrait-reference",
  "team-associate-1": "user-supplied/advocate-portrait-reference",
  "team-associate-2": "user-supplied/law-office-still-life",
  "team-admin": "user-supplied/firm-stationery",
  consultation: "user-supplied/justice-scales",
  "art-impounded-vehicle": "user-supplied/justice-scales",
  "art-buying-land": "user-supplied/firm-business-cards",
};
export const imageSrc = (key: string) => `/images/${(fallbacks[key] ?? key)}.jpg`;
