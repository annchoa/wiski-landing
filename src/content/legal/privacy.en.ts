import { CONTACT_EMAIL } from "@/config";
import type { LegalPoint } from "./legal-text";
import {
  PENDING_DATA,
  PHOTOS_KEPT_DAYS_AFTER_CANCEL,
  PHOTOS_KEPT_DAYS_AFTER_DELIVERY,
} from "./wiski-data";

const data = PENDING_DATA.en;

// A translation of `privacy.es.ts`, with no clause of its own.
export const PRIVACY_EN: LegalPoint[] = [
  {
    title: "Who is responsible for your data",
    blocks: [
      `${data.businessName}, with RUC ${data.ruc}, address at ${data.address}, phone number ${data.phone} and email ${CONTACT_EMAIL}, provides the Wiski Photobook service and is responsible for your personal data.`,
      "This policy covers this website and the photobook editor.",
    ],
  },
  {
    title: "What data we use",
    blocks: [
      [
        {
          label: "To make your photobook:",
          text: "the photos you upload and the texts you write.",
        },
        { label: "To deliver it:", text: "your name, email, phone number and delivery address." },
        { label: "To charge for it:", text: "the proof of payment that you send us." },
      ],
      "You do not need an account to design a photobook. We only ask for your contact and delivery details when you place an order.",
    ],
  },
  {
    title: "What we use them for",
    blocks: [
      "To make, charge and deliver your order, handle your complaints and comply with the law. We do not make automated decisions about you or send advertising without your permission.",
      "They are necessary to fulfill our contract with you and our legal obligations. Without your contact and delivery details we cannot send you the photobook. If they are incorrect, it may not arrive.",
    ],
  },
  {
    title: "Your photos and texts",
    blocks: [
      "They are yours. We only store, process and print them to make your photobook. We do not publish them or use them in advertising without first asking you for a separate authorization.",
      "If other people appear in your photos, you need their permission. If they are minors, the permission comes from their legal representative.",
      "Your photobook has its own link. Anyone who has that link can see the photobook and, while it is not locked, change it. Share it only with people you trust.",
    ],
  },
  {
    title: "Who we share them with",
    blocks: [
      [
        { label: "Servientrega:", text: "only what is necessary for the delivery." },
        { label: "Hosting:", text: `${data.hostingProvider}, which stores the data.` },
        { label: "Print shop:", text: `${data.printShop}.` },
        { label: "Authorities:", text: "when the law requires it." },
      ],
      "We do not sell your data.",
    ],
  },
  {
    title: "How long we keep them",
    blocks: [
      [
        {
          label: "Photos of a delivered photobook:",
          text: `at least ${PHOTOS_KEPT_DAYS_AFTER_DELIVERY} days after the delivery, in case it has to be printed again.`,
        },
        {
          label: "Photos of a canceled order:",
          text: `at least ${PHOTOS_KEPT_DAYS_AFTER_CANCEL} days after the cancellation.`,
        },
        {
          label: "Photobook with no order:",
          text: "we delete it, with its photos, one month after the last change.",
        },
        {
          label: "Data of the order and of the payment:",
          text: "for as long as the tax rules and the periods for complaints require them.",
        },
      ],
      "We are not a backup service: always keep your original photos.",
    ],
  },
  {
    title: "What your browser stores",
    blocks: [
      "This website and the editor store the language you choose in your browser. We do not use advertising or analytics cookies.",
    ],
  },
  {
    title: "Your rights",
    blocks: [
      "You can ask us, free of charge, to access your data, correct them, update them, delete them, receive them in a format that you can take with you, object to their use or limit it. You can also withdraw a permission that you gave us.",
      `Write to us at ${CONTACT_EMAIL} and we answer in 15 days at most. If you are not satisfied, you can file a complaint with the Superintendencia de Protección de Datos Personales.`,
    ],
  },
  {
    title: "Changes to this text",
    blocks: ["We can update this policy. The version in force is the one you see on this page."],
  },
];
