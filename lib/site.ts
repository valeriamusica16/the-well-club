const NICEEAT_MENU = "https://thewellclub.niceeat.co/carta/menu-principal";

export const SITE = {
  name: "The Well Club",
  shortName: "TWC",
  descriptor: "Capa nutricional",
  title: "The Well Club · Capa nutricional",
  description:
    "Proteína, carbohidratos, grasas, calorías, ingredientes y alérgenos de cada producto de The Well Club, y un Arma tu plato que muestra en vivo cómo queda tu elección.",
  tagline: "Eat well. Know well.",
  manifesto: "Made to make you feel good.",
  city: "Envigado, Antioquia",
  address: "City Plaza Centro Comercial · Loma del Escobero",
  hours: "Todos los días · 7:00 a. m. – 7:45 p. m.",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=6.1660017%2C-75.5696835",
  menuUrl: NICEEAT_MENU,
  welldoseUrl: "https://welldose.com.co",
  welldoseInstagram: "https://www.instagram.com/welldose_/",
  welldoseHandle: "@welldose_",
  author: "Valeria Sarmiento",
  authorRole: "nutricionista funcional · desarrolladora y diseñadora web",
} as const;

export function menuLink(anchor?: string) {
  return anchor ? `${NICEEAT_MENU}#${anchor}` : NICEEAT_MENU;
}

export const NAV = [
  { href: "/#arma-tu-plato", label: "Arma tu plato" },
  { href: "/#carta", label: "La carta" },
  { href: "/#welldose", label: "Welldose" },
  { href: "/#en-el-local", label: "En el local" },
  { href: "/#propuesta", label: "Propuesta" },
] as const;
