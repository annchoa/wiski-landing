import amazoniaFront from "@/assets/photobooks/enero 2027/amazonia-front.webp";
import amazoniaFrontBack from "@/assets/photobooks/enero 2027/amazonia-front-back.webp";
import chimborazo20x20Back from "@/assets/photobooks/enero 2027/chimborazo-20x20-back.webp";
import chimborazo20x20Front from "@/assets/photobooks/enero 2027/chimborazo-20x20-front.webp";
import chimborazo20x20FrontBack from "@/assets/photobooks/enero 2027/chimborazo-20x20-front-back.webp";
import chimborazoFront from "@/assets/photobooks/enero 2027/chimborazo-front.webp";
import chimborazoFrontBack from "@/assets/photobooks/enero 2027/chimborazo-front-back.webp";
import christmasBrilloPropioFront from "@/assets/photobooks/enero 2027/christmas-brillo-propio-front.webp";
import christmasLosDeSiempreFront from "@/assets/photobooks/enero 2027/christmas-los-de-siempre-front.webp";
import christmasRecuerdosFront from "@/assets/photobooks/enero 2027/christmas-recuerdos-front.webp";
import christmasSinFiltroFront from "@/assets/photobooks/enero 2027/christmas-sin-filtro-front.webp";
import friendshipDayFront from "@/assets/photobooks/enero 2027/friendship-day-front.webp";
import galapagosFront from "@/assets/photobooks/enero 2027/galapagos-front.webp";
import galapagosFrontBack from "@/assets/photobooks/enero 2027/galapagos-front-back.webp";
import mothersDayBack from "@/assets/photobooks/enero 2027/mothers-day-back.webp";
import mothersDayFront from "@/assets/photobooks/enero 2027/mothers-day-front.webp";
import mothersDayFrontBack from "@/assets/photobooks/enero 2027/mothers-day-front-back.webp";

export type Part = "front" | "back" | "frontBack";

export interface PhotobookPhoto {
  id: string;
  src: string;
  /** The title printed on the front cover. It is not translated. */
  title: string;
  part: Part;
}

export const PHOTOS = {
  chimborazo20x20Front: {
    id: "chimborazo-20x20-front",
    src: chimborazo20x20Front,
    title: "Chimborazo",
    part: "front",
  },
  chimborazo20x20Back: {
    id: "chimborazo-20x20-back",
    src: chimborazo20x20Back,
    title: "Chimborazo",
    part: "back",
  },
  chimborazo20x20FrontBack: {
    id: "chimborazo-20x20-front-back",
    src: chimborazo20x20FrontBack,
    title: "Chimborazo",
    part: "frontBack",
  },
  chimborazoFront: {
    id: "chimborazo-front",
    src: chimborazoFront,
    title: "Chimborazo",
    part: "front",
  },
  chimborazoFrontBack: {
    id: "chimborazo-front-back",
    src: chimborazoFrontBack,
    title: "Chimborazo",
    part: "frontBack",
  },
  galapagosFront: { id: "galapagos-front", src: galapagosFront, title: "Galápagos", part: "front" },
  galapagosFrontBack: {
    id: "galapagos-front-back",
    src: galapagosFrontBack,
    title: "Galápagos",
    part: "frontBack",
  },
  amazoniaFront: { id: "amazonia-front", src: amazoniaFront, title: "Amazonía", part: "front" },
  amazoniaFrontBack: {
    id: "amazonia-front-back",
    src: amazoniaFrontBack,
    title: "Amazonía",
    part: "frontBack",
  },
  mothersDayFront: { id: "mothers-day-front", src: mothersDayFront, title: "Mamá", part: "front" },
  friendshipDayFront: {
    id: "friendship-day-front",
    src: friendshipDayFront,
    title: "Amigas",
    part: "front",
  },
  mothersDayBack: {
    id: "mothers-day-back",
    src: mothersDayBack,
    title: "Mamá",
    part: "back",
  },
  mothersDayFrontBack: {
    id: "mothers-day-front-back",
    src: mothersDayFrontBack,
    title: "Mamá",
    part: "frontBack",
  },
  christmasRecuerdosFront: {
    id: "christmas-recuerdos-front",
    src: christmasRecuerdosFront,
    title: "Recuerdos",
    part: "front",
  },
  christmasLosDeSiempreFront: {
    id: "christmas-los-de-siempre-front",
    src: christmasLosDeSiempreFront,
    title: "Los de siempre",
    part: "front",
  },
  christmasBrilloPropioFront: {
    id: "christmas-brillo-propio-front",
    src: christmasBrilloPropioFront,
    title: "Brillo propio",
    part: "front",
  },
  christmasSinFiltroFront: {
    id: "christmas-sin-filtro-front",
    src: christmasSinFiltroFront,
    title: "Sin filtro",
    part: "front",
  },
} satisfies Record<string, PhotobookPhoto>;

// The 20x20 Chimborazo photobook is not here. It belongs to Wiski Ruta.
export const SHOWCASE_PHOTOS: PhotobookPhoto[] = [
  PHOTOS.galapagosFront,
  PHOTOS.mothersDayFront,
  PHOTOS.chimborazoFrontBack,
  PHOTOS.christmasRecuerdosFront,
  PHOTOS.amazoniaFront,
  PHOTOS.friendshipDayFront,
  PHOTOS.galapagosFrontBack,
  PHOTOS.christmasLosDeSiempreFront,
  PHOTOS.chimborazoFront,
  PHOTOS.christmasBrilloPropioFront,
  PHOTOS.amazoniaFrontBack,
  PHOTOS.christmasSinFiltroFront,
];

export const RUTA_PHOTOS: PhotobookPhoto[] = [
  PHOTOS.chimborazo20x20FrontBack,
  PHOTOS.chimborazo20x20Front,
  PHOTOS.chimborazo20x20Back,
];

export const MOMENTO_PHOTOS: PhotobookPhoto[] = [
  PHOTOS.mothersDayFrontBack,
  PHOTOS.mothersDayFront,
  PHOTOS.mothersDayBack,
];
