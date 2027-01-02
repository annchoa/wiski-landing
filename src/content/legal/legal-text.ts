import { PRIVACY_EN } from "./privacy.en";
import { PRIVACY_ES } from "./privacy.es";
import { TERMS_EN } from "./terms.en";
import { TERMS_ES } from "./terms.es";

export type LegalBlock = string | { label: string; text: string }[];

export interface LegalPoint {
  title: string;
  blocks: LegalBlock[];
}

export type LegalTextId = "terms" | "privacy";
export type Language = "es" | "en";

export const LEGAL_TEXTS: Record<LegalTextId, Record<Language, LegalPoint[]>> = {
  terms: { es: TERMS_ES, en: TERMS_EN },
  privacy: { es: PRIVACY_ES, en: PRIVACY_EN },
};
