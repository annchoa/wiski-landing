import { CONTACT_EMAIL } from "@/config";
import type { LegalPoint } from "./legal-text";
import {
  PENDING_DATA,
  PHOTOS_KEPT_DAYS_AFTER_CANCEL,
  PHOTOS_KEPT_DAYS_AFTER_DELIVERY,
} from "./wiski-data";

const data = PENDING_DATA.es;

// The facts come from the terms and conditions of wiski-app (points 2, 8, 9, 10 and 11).
// Change `privacy.en.ts` at the same time.
export const PRIVACY_ES: LegalPoint[] = [
  {
    title: "Quién responde por tus datos",
    blocks: [
      `${data.businessName}, con RUC ${data.ruc}, domicilio en ${data.address}, teléfono ${data.phone} y correo ${CONTACT_EMAIL}, presta el servicio de Wiski Photobook y responde por tus datos personales.`,
      "Esta política cubre esta página web y el editor de álbumes.",
    ],
  },
  {
    title: "Qué datos usamos",
    blocks: [
      [
        { label: "Para hacer tu álbum:", text: "las fotos que subes y los textos que escribes." },
        { label: "Para entregarlo:", text: "tu nombre, correo, teléfono y dirección de entrega." },
        { label: "Para cobrarlo:", text: "el comprobante de pago que nos envías." },
      ],
      "Diseñar un álbum no necesita una cuenta. Solo te pedimos tus datos de contacto y de entrega cuando haces un pedido.",
    ],
  },
  {
    title: "Para qué los usamos",
    blocks: [
      "Para hacer, cobrar y entregar tu pedido, atender tus reclamos y cumplir la ley. No tomamos decisiones automatizadas sobre ti ni enviamos publicidad sin tu permiso.",
      "Son necesarios para cumplir nuestro contrato contigo y nuestras obligaciones legales. Sin tus datos de contacto y de entrega no podemos enviarte el álbum. Si son incorrectos, puede no llegar.",
    ],
  },
  {
    title: "Tus fotos y textos",
    blocks: [
      "Son tuyos. Solo los guardamos, procesamos e imprimimos para hacer tu álbum. No los publicamos ni los usamos en publicidad sin pedirte antes una autorización aparte.",
      "Si en tus fotos aparecen otras personas, necesitas su permiso. Si son menores de edad, el permiso es de su representante legal.",
      "Tu álbum tiene un enlace propio. Quien tenga ese enlace puede ver el álbum y, mientras no esté bloqueado, cambiarlo. Compártelo solo con personas de confianza.",
    ],
  },
  {
    title: "Con quién los compartimos",
    blocks: [
      [
        { label: "Servientrega:", text: "solo lo necesario para la entrega." },
        { label: "Alojamiento:", text: `${data.hostingProvider}, que guarda los datos.` },
        { label: "Imprenta:", text: `${data.printShop}.` },
        { label: "Autoridades:", text: "cuando la ley lo exige." },
      ],
      "No vendemos tus datos.",
    ],
  },
  {
    title: "Cuánto tiempo los guardamos",
    blocks: [
      [
        {
          label: "Fotos de un álbum entregado:",
          text: `al menos ${PHOTOS_KEPT_DAYS_AFTER_DELIVERY} días después de la entrega, por si hay que volver a imprimirlo.`,
        },
        {
          label: "Fotos de un pedido cancelado:",
          text: `al menos ${PHOTOS_KEPT_DAYS_AFTER_CANCEL} días después de la cancelación.`,
        },
        {
          label: "Álbum sin pedido:",
          text: "lo borramos, con sus fotos, un mes después del último cambio.",
        },
        {
          label: "Datos del pedido y del pago:",
          text: "mientras los exijan las normas tributarias y los plazos de reclamo.",
        },
      ],
      "No somos un servicio de respaldo: conserva siempre tus fotos originales.",
    ],
  },
  {
    title: "Qué guarda tu navegador",
    blocks: [
      "Esta página y el editor guardan en tu navegador el idioma que eliges. No usamos cookies de publicidad ni de análisis.",
    ],
  },
  {
    title: "Tus derechos",
    blocks: [
      "Puedes pedirnos gratis acceder a tus datos, corregirlos, actualizarlos, eliminarlos, recibirlos en un formato que puedas llevarte, oponerte a su uso o limitarlo. También puedes retirar un permiso que nos hayas dado.",
      `Escríbenos a ${CONTACT_EMAIL} y te respondemos en 15 días como máximo. Si no quedas conforme, puedes reclamar ante la Superintendencia de Protección de Datos Personales.`,
    ],
  },
  {
    title: "Cambios en este texto",
    blocks: ["Podemos actualizar esta política. La versión vigente es la que ves en esta página."],
  },
];
