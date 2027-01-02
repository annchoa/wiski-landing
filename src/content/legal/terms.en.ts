import { CONTACT_EMAIL } from "@/config";
import type { LegalPoint } from "./legal-text";
import {
  PENDING_DATA,
  PHOTOS_KEPT_DAYS_AFTER_CANCEL,
  PHOTOS_KEPT_DAYS_AFTER_DELIVERY,
} from "./wiski-data";

const data = PENDING_DATA.en;

// A copy of `app/src/lib/terms/en.ts` of wiski-app, which is the source. Change it there first.
export const TERMS_EN: LegalPoint[] = [
  {
    title: "Who we are",
    blocks: [
      `Wiski is an Ecuadorian service of printed photo albums. It is provided by ${data.businessName}, with RUC ${data.ruc}, address at ${data.address}, phone number ${data.phone} and email ${CONTACT_EMAIL}. In this text, “Wiski” and “we” are that person or company, and “you” are the person who places the order.`,
      "When you check “I accept the terms and conditions” and confirm your order, you accept this text. To buy, you must be 18 years old or older, or do it with your legal representative.",
    ],
  },
  {
    title: "Your album",
    blocks: [
      "You design the album: you choose the photos, the cover, the texts and the order of the pages. We print it exactly as you confirm it.",
      "Before you confirm, check the texts, the crops, the empty slots and the low resolution warnings. We do not correct photos or spelling. The colors on paper can be slightly different from those on your screen.",
      "Your album has its own link and does not need an account. Anyone who has that link can see the album and, while it is not locked, change it. Share it only with people you trust.",
      "If you do not place an order, we delete the album and its photos one month after the last change.",
    ],
  },
  {
    title: "Price and payment",
    blocks: [
      `Prices are in United States dollars. Before you confirm, you see the original price, the discount, the subtotal, the IVA and the total. The total includes shipping within ${data.deliveryZone}: there are no additional charges.`,
      "You can pay by bank transfer or with DeUna. Then you send us the proof of payment, by WhatsApp or from the page of your order. Your order is paid when we verify that the money arrived in our account. The price of a confirmed order does not change.",
      "We give you the sales receipt that the law requires.",
    ],
  },
  {
    title: "Changes and cancellation",
    blocks: [
      "When you confirm the order, the album is locked so that we print exactly what you approved.",
      [
        {
          label: "Before you pay:",
          text: "you can cancel at no cost. Write to us.",
        },
        {
          label: "Paid, but not printed yet:",
          text: "write to us as soon as possible. We can open the album so that you can correct it without paying again.",
        },
        { label: "Already in printing:", text: "we cannot stop it." },
      ],
      "A paid order cannot be canceled, because the album is made only for you. This does not affect your rights if you do not receive it (point 5) or if it arrives with a defect (point 6).",
    ],
  },
  {
    title: "Delivery",
    blocks: [
      "Your album arrives between 1 and 15 calendar days after we confirm your payment. Servientrega delivers it to the address that you entered, so check it carefully.",
      "If we see that we will not arrive on time, we let you know. If the period ends and you do not have your album, write to us: we agree on a new date with you and, if we cannot meet it, we refund everything you paid. If the package is lost or damaged on the way, we are responsible.",
      "If the address had an error or nobody received the package, we arrange a new delivery with you. We will tell you its cost before we make it.",
    ],
  },
  {
    title: "If something went wrong",
    blocks: [
      "If your album arrives with a printing or binding defect, damaged, incomplete or different from the one you confirmed, write to us with your order number and some photos of the problem. We repair it or print it again at no cost, shipping included. If that is not possible, we refund what you paid. We resolve it in 30 days at most.",
    ],
  },
  {
    title: "Returns",
    blocks: [
      "The law allows you to return or exchange a purchase within the 15 working days after you receive it, if the nature of the product allows it and it is in the same condition in which it arrived.",
      "Each album is printed with your photos and your texts, and nobody else can use it. Because of that nature, we do not accept returns for a change of mind when the album is already printed. This does not affect your rights if the album has a defect (point 6).",
      "When a refund is due, we give you money back, not vouchers or credit notes for another purchase.",
    ],
  },
  {
    title: "Your photos and texts",
    blocks: [
      "Your photos and texts are yours. You only give us permission to store, process and print them in order to make your album. We do not publish them or use them in advertising without first asking you for a separate authorization.",
      "When you upload them, you declare that you have the right to use them and that you have the permission of the people who appear in them. If they are minors, the permission comes from their legal representative.",
      "We do not print illegal content, such as child sexual abuse material, or content that violates the rights of other people. If we reject an order for this reason, we explain it to you and refund what you paid, unless an authority orders otherwise.",
    ],
  },
  {
    title: "How long we keep your photos",
    blocks: [
      `We keep your photos for at least ${PHOTOS_KEPT_DAYS_AFTER_DELIVERY} days after the delivery of your album, in case it has to be printed again. If your order is canceled, we keep them for at least ${PHOTOS_KEPT_DAYS_AFTER_CANCEL} days after the cancellation. After that time we can delete them, and we will no longer be able to reprint the album.`,
      "Wiski is not a backup service: always keep your original photos.",
    ],
  },
  {
    title: "Your personal data",
    blocks: [
      [
        {
          label: "Who is responsible for them:",
          text: `${data.businessName}, with the contact details in point 1.`,
        },
        {
          label: "What data we use:",
          text: "name, email, phone number, delivery address, proof of payment, photos and texts of the album.",
        },
        {
          label: "What for:",
          text: "to make, charge and deliver your order, handle your complaints and comply with the law. We do not make automated decisions about you or send advertising without your permission.",
        },
        {
          label: "Why we can use them:",
          text: "they are necessary to fulfill this contract and our legal obligations. Without your contact and delivery details we cannot send you the album. If they are incorrect, it may not arrive.",
        },
        {
          label: "Who we share them with:",
          text: `with Servientrega, only what is necessary for the delivery; with ${data.hostingProvider}, which stores the data; with ${data.printShop}; and with the authorities, when the law requires it. We do not sell them.`,
        },
        {
          label: "How long:",
          text: "the photos, as point 9 says. The data of the order and of the payment, for as long as the tax rules and the periods for complaints require them.",
        },
      ],
      `You can ask us, free of charge, to access your data, correct them, update them, delete them, receive them in a format that you can take with you, object to their use or limit it. You can also withdraw a permission that you gave us. Write to us at ${CONTACT_EMAIL} and we answer in 15 days at most. If you are not satisfied, you can file a complaint with the Superintendencia de Protección de Datos Personales.`,
    ],
  },
  {
    title: "Complaints and applicable law",
    blocks: [
      `If you have a problem, write to us first at ${CONTACT_EMAIL} or on WhatsApp at ${data.whatsapp}: we want to resolve it with you. At any time you can go to the Defensoría del Pueblo or to the corresponding authority or judge.`,
      "The laws of Ecuador apply. Nothing in this text takes away rights that the law gives you as a consumer.",
    ],
  },
  {
    title: "Changes to this text",
    blocks: [
      "We can update these terms. The version that you accepted when you confirmed your order applies to it.",
    ],
  },
];
