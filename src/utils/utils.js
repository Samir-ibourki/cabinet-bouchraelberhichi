import {
  Activity,
  CalendarCheck,
  CigaretteOff,
  ClipboardCheck,
  DoorOpen,
  HeartHandshake,
  HeartPulse,
  MessageCircleHeart,
  Moon,
  ScanLine,
  Stethoscope,
  Wind,
} from "lucide-react";

import accueilImg from "../assets/br.webp";
import consultationImg from "../assets/img2.webp";
import examensImg from "../assets/img3.webp";
import receptionImg from "../assets/img1.webp";

import photoMain from "../assets/img2.webp";
import photoA from "../assets/br.webp";
import photoB from "../assets/img3.webp";
import { AllergologyIcon, LungsIcon } from "../components/Icons";

// Navlinks
export const navLinks = [
  { id: "accueil", label: "Accueil" },
  { id: "specialites", label: "Spécialités" },
  { id: "apropos", label: "À propos" },
  { id: "cabinet", label: "Le Cabinet" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export const STEPS = [
  {
    icon: DoorOpen,
    badge: "À l'arrivée",
    title: "Un accueil attentif",
    text: "Du temps pour vous écouter, dès votre arrivée au cabinet.",
    href: "#contact",
    cta: "Nous contacter",
  },
  {
    icon: Stethoscope,
    badge: "La consultation",
    title: "Un échange serein",
    text: "Un moment pour comprendre vos symptômes et votre santé respiratoire.",
    href: "#specialites",
    cta: "Voir les spécialités",
  },
  {
    icon: Activity,
    badge: "Les examens",
    title: "Des examens sur place",
    text: "Les examens respiratoires et allergologiques réalisés au même endroit.",
    href: "#examens",
    cta: "Voir les examens",
  },
  {
    icon: CalendarCheck,
    badge: "Le suivi",
    title: "Un suivi clair",
    text: "Des explications simples et un suivi adapté à votre situation.",
    href: "#contact",
    cta: "Prendre rendez-vous",
  },
];

//Specialites
export const SPECIALTIES = [
  {
    id: "pneumologie",
    icon: LungsIcon,
    title: "Pneumologie",
    intro:
      "Diagnostic et suivi des maladies de l'appareil respiratoire, de la toux qui dure aux maladies chroniques.",
    items: [
      "Asthme",
      "BPCO",
      "Toux chronique",
      "Essoufflement",
      "Apnée du sommeil",
      "Sevrage tabagique",
    ],
    exams: [
      "Spirométrie (EFR)",
      "Oxymétrie",
      "Test de marche",
      "Polygraphie du sommeil",
    ],
  },
  {
    id: "allergologie",
    icon: AllergologyIcon,
    title: "Allergologie",
    intro:
      "Identifier ce qui déclenche vos réactions et mettre en place une prise en charge adaptée.",
    items: [
      "Rhinite allergique",
      "Asthme allergique",
      "Allergies alimentaires",
      "Allergies médicamenteuses",
      "Urticaire",
      "Allergies aux piqûres",
    ],
    exams: ["Tests cutanés (prick tests)", "Bilan allergique"],
  },
];

export const respiratoryServices = [
  {
    label: "Asthme & allergies respiratoires",
    detail: "Évaluation et suivi des symptômes respiratoires.",
    icon: Wind,
  },
  {
    label: "Tests d’allergie & examen du souffle",
    detail: "Des examens adaptés pour mieux comprendre votre respiration.",
    icon: ClipboardCheck,
  },
  {
    label: "Tuberculose",
    detail: "Dépistage et accompagnement spécialisé.",
    icon: HeartPulse,
  },
  {
    label: "Endoscopie bronchique",
    detail: "Exploration des bronches selon votre situation.",
    icon: ScanLine,
  },
  {
    label: "Sevrage tabagique",
    detail: "Un accompagnement adapté pour arrêter de fumer.",
    icon: CigaretteOff,
  },
  {
    label: "Sommeil & ventilation",
    detail: "Prise en charge des troubles du sommeil et de la respiration.",
    icon: Moon,
  },
];

// A propos
export const Steps = [
  {
    title: "Expérience hospitalière",
    places: [
      "CHU de Dakar",
      "CHU de Marrakech",
      "Hôpitaux du Sud-Ouest de France",
    ],
  },
  {
    title: "Formation en allergologie",
    places: ["Université Paris-Sorbonne"],
  },
  {
    title: "Formations complémentaires",
    places: ["Université Paris Cité", "Université de Lille"],
  },
  {
    title: "Activité en cabinet",
    places: ["Cabinet de Pneumologie & Allergologie, Inezgane"],
  },
];

export const COLUMNS = [
  {
    key: "left",
    label: "Pneumologie",
    items: respiratoryServices.slice(0, 3),
  },
  {
    key: "right",
    label: "Allergologie",
    items: respiratoryServices.slice(3, 6),
  },
];

export const INTRO =
  "Pneumologue et allergologue, le Dr Bouchra El Berhichi a exercé dans plusieurs établissements hospitaliers, à Dakar, à Marrakech et dans le Sud-Ouest de la France, avant d'ouvrir son cabinet à Inezgane.";

export const APPROACH =
  "Une écoute attentive, des explications claires et une prise en charge adaptée à chaque patient.";

// Cabinet
export const moments = [
  {
    icon: MessageCircleHeart,
    title: "On commence par vous écouter",
    text: "Prenez le temps de raconter ce qui vous amène et les questions que vous vous posez.",
  },
  {
    icon: Stethoscope,
    title: "On fait le point ensemble",
    text: "Votre médecin vous explique les prochaines étapes avec des mots simples.",
  },
  {
    icon: HeartHandshake,
    title: "Un suivi adapté à votre situation",
    text: "La prise en charge se construit selon vos besoins et votre parcours.",
  },
];
export const CABINET_PHOTOS = [
  {
    id: "accueil",
    image: accueilImg,
    title: "Accueil chaleureux & salle d'attente lumineuse",
    description:
      "Un espace calme et confortable pensé pour vous accueillir dans les meilleures conditions dès votre arrivée.",
    overlay: "from-[#112A3A]/90 via-[#112A3A]/30 to-transparent",
  },
  {
    id: "consultation",
    image: consultationImg,
    title: "Cabinet de consultation & d'écoute médicale",
    description:
      "Un cadre confidentiel dédié à l'échange, à l'examen clinique et à l'explication claire de votre bilan.",
    overlay: "from-[#173D55]/90 via-[#1E4E6E]/35 to-transparent",
  },
  {
    id: "examens",
    image: examensImg,
    title: "Salle d'examens respiratoires & allergologiques",
    description:
      "Équipée pour réaliser spirométrie, oxymétrie et tests cutanés sur place en toute sécurité.",
    overlay: "from-[#0F2A3A]/90 via-[#173D55]/30 to-transparent",
  },
  {
    id: "reception",
    image: receptionImg,
    title: "Réception du cabinet à Inezgane",
    description:
      "Notre secrétariat vous oriente pour la prise de rendez-vous et la préparation de vos examens.",
    overlay: "from-[#173D55]/90 via-[#173D55]/30 to-transparent",
  },
];

export const photos = [
  { src: photoMain, alt: "Espace de consultation du cabinet" },
  { src: photoA, alt: "Espace d’accueil du cabinet" },
  { src: photoB, alt: "Équipement du cabinet" },
];

//Faqs
export const FAQS = [
  {
    q: "Comment prendre rendez-vous ?",
    a: "Appelez le cabinet ou envoyez un message WhatsApp depuis les boutons de contact. L’équipe vous répondra pour convenir d’un créneau.",
  },
  {
    q: "Que dois-je apporter à la consultation ?",
    a: "Si vous en avez, apportez vos anciens examens, comptes rendus, ordonnances et la liste de vos traitements. Ces éléments aideront le médecin à mieux comprendre votre situation.",
  },
  {
    q: "Comment se préparer à un examen ?",
    a: "Les consignes peuvent varier selon l’examen prévu. Contactez le cabinet avant votre rendez-vous pour connaître les recommandations adaptées à votre situation.",
  },
  {
    q: "Où se trouve le cabinet ?",
    a: "Le cabinet se trouve à l’Immeuble Alhouria, n° 45, en face du souk Al Houria, au 4e étage avec ascenseur, à Inezgane. Le bouton Itinéraire ouvre la carte.",
  },
  {
    q: "Comment modifier un rendez-vous ?",
    a: "Appelez le cabinet ou envoyez un message WhatsApp dès que possible afin de demander un autre créneau.",
  },
];

// Contact
export const PHONE_LABEL = "+212 5 28 33 23 32";
export const PHONE_TEL = "+212528332332";
export const WHATSAPP_NUMBER = "212661289464";
export const WHATSAPP_MSG =
  "Bonjour, je souhaite prendre rendez-vous au cabinet du Dr El Berhichi.";

export const ADDRESS_LINES = [
  "Imm. Al Houria, N° 45",
  "En face du souk Al Houria, 4ème étage (avec ascenseur), Inezgane",
];

export const HOURS = [
  { day: "Lundi – Vendredi", time: "08:30 – 17:00" },
  { day: "Samedi", time: "09:00 – 12:00" },
  { day: "Dimanche", time: "Fermé" },
];

export const MAPS_QUERY = "30.358739368847548, -9.527798962131529";
export const MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&z=17&output=embed`;
export const MAPS_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAPS_QUERY)}`;
