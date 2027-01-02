// The data that the legal texts share. wiski-app is the source of all of it.

// From `api/src/order/domain/entities/old-photos.ts`.
export const PHOTOS_KEPT_DAYS_AFTER_DELIVERY = 90;
export const PHOTOS_KEPT_DAYS_AFTER_CANCEL = 30;

// TODO: PLACEHOLDER. Replace each text in brackets with the real data, here and in
// `app/src/lib/terms/pendingData.ts`. Then remove the draft line of the legal pages.
export const PENDING_DATA = {
  es: {
    businessName: "[nombre o razón social pendiente]",
    ruc: "[RUC pendiente]",
    address: "[dirección y ciudad pendientes]",
    phone: "[teléfono pendiente]",
    deliveryZone: "[zona de entrega pendiente]",
    hostingProvider: "[proveedor de alojamiento y país pendientes]",
    printShop: "[imprenta pendiente]",
    whatsapp: "[número de WhatsApp pendiente]",
  },
  en: {
    businessName: "[name or registered business name pending]",
    ruc: "[RUC pending]",
    address: "[address and city pending]",
    phone: "[phone number pending]",
    deliveryZone: "[delivery zone pending]",
    hostingProvider: "[hosting provider and country pending]",
    printShop: "[print shop pending]",
    whatsapp: "[WhatsApp number pending]",
  },
};
