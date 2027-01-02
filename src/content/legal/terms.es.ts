import { CONTACT_EMAIL } from "@/config";
import type { LegalPoint } from "./legal-text";
import {
  PENDING_DATA,
  PHOTOS_KEPT_DAYS_AFTER_CANCEL,
  PHOTOS_KEPT_DAYS_AFTER_DELIVERY,
} from "./wiski-data";

const data = PENDING_DATA.es;

// A copy of `app/src/lib/terms/es.ts` of wiski-app, which is the source. Change it there first.
export const TERMS_ES: LegalPoint[] = [
  {
    title: "Quiénes somos",
    blocks: [
      `Wiski es un servicio ecuatoriano de álbumes de fotos impresos. Lo presta ${data.businessName}, con RUC ${data.ruc}, domicilio en ${data.address}, teléfono ${data.phone} y correo ${CONTACT_EMAIL}. En este texto, «Wiski» y «nosotros» somos esa persona o empresa, y «tú» eres quien hace el pedido.`,
      "Al marcar «Acepto los términos y condiciones» y confirmar tu pedido, aceptas este texto. Para comprar debes tener 18 años o más, o hacerlo con tu representante legal.",
    ],
  },
  {
    title: "Tu álbum",
    blocks: [
      "Tú diseñas el álbum: eliges las fotos, la portada, los textos y el orden de las páginas. Nosotros lo imprimimos tal como lo confirmas.",
      "Antes de confirmar, revisa los textos, los recortes, los huecos sin foto y los avisos de baja resolución. No corregimos fotos ni ortografía. Los colores del papel pueden variar un poco respecto a los de tu pantalla.",
      "Tu álbum tiene un enlace propio y no necesita una cuenta. Quien tenga ese enlace puede ver el álbum y, mientras no esté bloqueado, cambiarlo. Compártelo solo con personas de confianza.",
      "Si no haces un pedido, borramos el álbum y sus fotos un mes después del último cambio.",
    ],
  },
  {
    title: "Precio y pago",
    blocks: [
      `Los precios están en dólares de los Estados Unidos de América. Antes de confirmar ves el precio original, el descuento, el subtotal, el IVA y el total. El total incluye el envío dentro de ${data.deliveryZone}: no hay cargos adicionales.`,
      "Puedes pagar por transferencia bancaria o con DeUna. Después nos envías el comprobante, por WhatsApp o desde la página de tu pedido. Tu pedido queda pagado cuando comprobamos que el dinero llegó a nuestra cuenta. El precio de un pedido confirmado no cambia.",
      "Te entregamos el comprobante de venta que exige la ley.",
    ],
  },
  {
    title: "Cambios y cancelación",
    blocks: [
      "Al confirmar el pedido, el álbum se bloquea para que imprimamos justo lo que aprobaste.",
      [
        {
          label: "Antes de pagar:",
          text: "puedes cancelar sin costo. Escríbenos.",
        },
        {
          label: "Pagado, pero aún sin imprimir:",
          text: "escríbenos cuanto antes. Podemos abrir el álbum para que lo corrijas sin pagar de nuevo.",
        },
        { label: "Ya en impresión:", text: "no podemos detenerlo." },
      ],
      "Un pedido pagado no se puede cancelar, porque el álbum se fabrica solo para ti. Esto no afecta tus derechos si no lo recibes (punto 5) o si llega con una falla (punto 6).",
    ],
  },
  {
    title: "Entrega",
    blocks: [
      "Tu álbum llega entre 1 y 15 días calendario después de que confirmamos tu pago. Lo entrega Servientrega en la dirección que escribiste, así que revísala bien.",
      "Si vemos que no llegaremos a tiempo, te avisamos. Si el plazo se cumple y no tienes tu álbum, escríbenos: acordamos contigo una nueva fecha y, si no podemos cumplirla, te devolvemos todo lo que pagaste. Si el paquete se pierde o se daña en el camino, respondemos nosotros.",
      "Si la dirección tenía un error o nadie recibió el paquete, coordinamos contigo una nueva entrega. Te diremos su costo antes de hacerla.",
    ],
  },
  {
    title: "Si algo salió mal",
    blocks: [
      "Si tu álbum llega con una falla de impresión o de encuadernación, dañado, incompleto o distinto del que confirmaste, escríbenos con tu número de pedido y unas fotos del problema. Lo reparamos o lo volvemos a imprimir sin costo, envío incluido. Si eso no es posible, te devolvemos lo que pagaste. Lo resolvemos en 30 días como máximo.",
    ],
  },
  {
    title: "Devoluciones",
    blocks: [
      "La ley te permite devolver o cambiar una compra dentro de los 15 días hábiles siguientes a recibirla, si la naturaleza del producto lo permite y está en el mismo estado en que llegó.",
      "Cada álbum se imprime con tus fotos y tus textos, y nadie más puede usarlo. Por esa naturaleza, no aceptamos devoluciones por un cambio de opinión cuando el álbum ya está impreso. Esto no afecta tus derechos si el álbum tiene una falla (punto 6).",
      "Cuando corresponda devolverte dinero, te devolvemos dinero, no vales ni notas de crédito para otra compra.",
    ],
  },
  {
    title: "Tus fotos y textos",
    blocks: [
      "Tus fotos y textos son tuyos. Solo nos das permiso para guardarlos, procesarlos e imprimirlos con el fin de hacer tu álbum. No los publicamos ni los usamos en publicidad sin pedirte antes una autorización aparte.",
      "Al subirlos, declaras que tienes derecho a usarlos y que cuentas con el permiso de las personas que aparecen. Si son menores de edad, el permiso es de su representante legal.",
      "No imprimimos contenido ilegal, como material de abuso sexual infantil, ni contenido que vulnere derechos de otras personas. Si rechazamos un pedido por este motivo, te lo explicamos y te devolvemos lo que pagaste, salvo que una autoridad ordene otra cosa.",
    ],
  },
  {
    title: "Cuánto tiempo guardamos tus fotos",
    blocks: [
      `Guardamos tus fotos al menos ${PHOTOS_KEPT_DAYS_AFTER_DELIVERY} días después de la entrega de tu álbum, por si hay que volver a imprimirlo. Si se cancela tu pedido, las guardamos al menos ${PHOTOS_KEPT_DAYS_AFTER_CANCEL} días después de la cancelación. Pasado ese tiempo podemos borrarlas, y ya no podremos reimprimir el álbum.`,
      "Wiski no es un servicio de respaldo: conserva siempre tus fotos originales.",
    ],
  },
  {
    title: "Tus datos personales",
    blocks: [
      [
        {
          label: "Quién responde por ellos:",
          text: `${data.businessName}, con los datos de contacto del punto 1.`,
        },
        {
          label: "Qué datos usamos:",
          text: "nombre, correo, teléfono, dirección de entrega, comprobante de pago, fotos y textos del álbum.",
        },
        {
          label: "Para qué:",
          text: "hacer, cobrar y entregar tu pedido, atender tus reclamos y cumplir la ley. No tomamos decisiones automatizadas sobre ti ni enviamos publicidad sin tu permiso.",
        },
        {
          label: "Por qué podemos usarlos:",
          text: "son necesarios para cumplir este contrato y nuestras obligaciones legales. Sin tus datos de contacto y de entrega no podemos enviarte el álbum. Si son incorrectos, puede no llegar.",
        },
        {
          label: "Con quién los compartimos:",
          text: `con Servientrega, solo lo necesario para la entrega; con ${data.hostingProvider}, que guarda los datos; con ${data.printShop}; y con las autoridades, cuando la ley lo exige. No los vendemos.`,
        },
        {
          label: "Cuánto tiempo:",
          text: "las fotos, según el punto 9. Los datos del pedido y del pago, mientras los exijan las normas tributarias y los plazos de reclamo.",
        },
      ],
      `Puedes pedirnos gratis acceder a tus datos, corregirlos, actualizarlos, eliminarlos, recibirlos en un formato que puedas llevarte, oponerte a su uso o limitarlo. También puedes retirar un permiso que nos hayas dado. Escríbenos a ${CONTACT_EMAIL} y te respondemos en 15 días como máximo. Si no quedas conforme, puedes reclamar ante la Superintendencia de Protección de Datos Personales.`,
    ],
  },
  {
    title: "Reclamos y ley aplicable",
    blocks: [
      `Si tienes un problema, escríbenos primero a ${CONTACT_EMAIL} o al WhatsApp ${data.whatsapp}: queremos resolverlo contigo. En cualquier momento puedes acudir a la Defensoría del Pueblo o a la autoridad o al juez que corresponda.`,
      "Se aplican las leyes del Ecuador. Nada de este texto te quita derechos que la ley te reconoce como consumidor.",
    ],
  },
  {
    title: "Cambios en este texto",
    blocks: [
      "Podemos actualizar estos términos. A tu pedido se le aplica la versión que aceptaste al confirmarlo.",
    ],
  },
];
