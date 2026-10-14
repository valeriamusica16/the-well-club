import type { AllergenId } from "@/lib/allergens";

type Per100 = readonly [kcal: number, protein: number, carbs: number, fat: number, fiber: number, sugars: number];

type IngredientSpec = {
  name: string;
  per100: Per100;
  color: string;
  allergens?: readonly AllergenId[];
  traces?: readonly AllergenId[];
  allergenNotes?: Partial<Record<AllergenId, string>>;
  addedSugar?: boolean;
  source?: "etiqueta" | "referencia" | "estimado";
  pending?: string;
};

const PENDING_SUPPLIER = "Composición del proveedor por confirmar";
const PENDING_RECIPE = "Receta de cocina por confirmar";

export const INGREDIENTS = {
  welldose: {
    name: "Proteína Welldose ISOLATE",
    per100: [360, 83.3, 6.7, 0, 0, 0],
    color: "#efe8dc",
    allergens: ["leche", "huevo", "gluten"], allergenNotes: { leche: "suero de leche", huevo: "albúmina", gluten: "avena en polvo" },
    traces: ["soya", "mani"],
    source: "etiqueta",
  },
  vegan3333: {
    name: "Proteína vegana 3333 Wellness",
    per100: [380, 73.3, 10, 6.5, 4, 1.5],
    color: "#d9d2bf",
    source: "estimado",
    pending: "Confirmado: 22 g de proteína por porción. El resto, por ficha del proveedor",
  },
  almondMilk: { name: "Leche de almendras", per100: [15, 0.6, 0.6, 1.2, 0.3, 0], color: "#efe7da", allergens: ["frutos-secos"], allergenNotes: { "frutos-secos": "almendra" }, source: "referencia" },
  lactoseFreeMilk: { name: "Leche deslactosada", per100: [46, 3.1, 4.8, 1.6, 0, 4.8], color: "#f6f3ec", allergens: ["leche"], source: "referencia" },
  espresso: { name: "Café espresso", per100: [9, 0.1, 1.7, 0.2, 0, 0], color: "#3b2418", source: "referencia" },
  brewedCoffee: { name: "Café de origen", per100: [2, 0.1, 0, 0, 0, 0], color: "#4a2c1d", source: "referencia" },
  coldBrewGanoderma: { name: "Café frío con ganoderma", per100: [3, 0.2, 0.4, 0, 0, 0], color: "#4a2c1d", source: "estimado" },
  ganoderma: { name: "Extracto de ganoderma", per100: [250, 8, 60, 2, 50, 0], color: "#7a3b22", source: "estimado" },
  greenJuice: { name: "Jugo de pepino, apio, espinaca, jengibre y limón", per100: [20, 0.8, 4, 0.2, 0.6, 2.2], color: "#8fb35a", source: "estimado" },
  shinyMix: { name: "Mix superfood y adaptógenos SHINY", per100: [320, 22, 42, 6, 22, 6], color: "#5c7d3c", source: "estimado", pending: PENDING_SUPPLIER },
  lemonJuice: { name: "Zumo de limón", per100: [22, 0.4, 6.9, 0.2, 0.3, 2.5], color: "#f2e7a0", source: "referencia" },
  allulose: { name: "Alulosa", per100: [20, 0, 0, 0, 0, 0], color: "#f7f5f0", source: "referencia" },
  matcha: { name: "Matcha", per100: [324, 30.6, 38.9, 5.3, 38.5, 0], color: "#7fa046", source: "referencia" },
  cocoa: { name: "Cacao en polvo", per100: [228, 19.6, 57.9, 13.7, 37, 1.8], color: "#4b2a1c", source: "referencia" },
  cinnamon: { name: "Canela", per100: [247, 4, 80.6, 1.2, 53, 2.2], color: "#a5612e", source: "referencia" },
  spirulina: { name: "Espirulina", per100: [290, 57.5, 23.9, 7.7, 3.6, 3.1], color: "#2f5d4e", source: "referencia" },
  padamGolden: { name: "Golden Padam", per100: [350, 5, 68, 6, 12, 25], color: "#e3a72f", source: "estimado", pending: PENDING_SUPPLIER },
  padamChai: { name: "Chai Padam", per100: [350, 6, 66, 6, 14, 8], color: "#b07a4f", source: "estimado", pending: PENDING_SUPPLIER },
  padamBlue: { name: "Buddhi Blue Padam", per100: [340, 8, 60, 6, 16, 5], color: "#3f6fb5", source: "estimado", pending: PENDING_SUPPLIER },
  padamPink: { name: "Pink Glow Padam", per100: [330, 10, 58, 4, 15, 8], color: "#e07a9a", source: "estimado", pending: PENDING_SUPPLIER },

  chicken: { name: "Pollo cocinado", per100: [165, 31, 0, 3.6, 0, 0], color: "#e3c39a", source: "referencia" },
  salmon: { name: "Salmón ahumado", per100: [117, 18.3, 0, 4.3, 0, 0], color: "#ee8a5f", allergens: ["pescado"], source: "referencia" },
  lentilPatty: { name: "Tortas de lentejas y setas", per100: [175, 9, 21, 6, 6.5, 1.5], color: "#8f6236", source: "estimado", pending: PENDING_RECIPE },
  turkey: { name: "Pechuga de pavo ahumada", per100: [98, 20, 2, 1, 0, 1.5], color: "#e6b4a3", source: "estimado" },
  roastBeef: { name: "Roast beef pimienta y mostaza", per100: [135, 22, 1.5, 4.5, 0, 0.5], color: "#874a39", allergens: ["mostaza"], allergenNotes: { mostaza: "costra de mostaza" }, source: "estimado" },
  egg: { name: "Huevo", per100: [143, 12.6, 0.7, 9.5, 0, 0.4], color: "#f4c548", allergens: ["huevo"], source: "referencia" },

  cottage: { name: "Queso cottage", per100: [98, 11.1, 3.4, 4.3, 0, 2.7], color: "#f6f4ec", allergens: ["leche"], source: "referencia" },
  feta: { name: "Queso feta", per100: [264, 14.2, 4.1, 21.3, 0, 4.1], color: "#fbf9f1", allergens: ["leche"], source: "referencia" },
  stracciatella: { name: "Queso stracciatella", per100: [260, 11, 2.5, 23, 0, 2], color: "#fffcf3", allergens: ["leche"], source: "referencia" },
  burrata: { name: "Burrata", per100: [275, 13, 2, 24, 0, 1.5], color: "#fdfaf0", allergens: ["leche"], source: "referencia" },
  provolone: { name: "Queso provolone", per100: [351, 25.6, 2.1, 26.6, 0, 0.6], color: "#f1d48a", allergens: ["leche"], source: "referencia" },
  buffaloFormaggio: { name: "Formaggio de búfala", per100: [310, 19, 1.5, 25, 0, 1], color: "#f5ebcf", allergens: ["leche"], source: "referencia" },
  buffaloMozzarella: { name: "Mozzarella de búfala", per100: [255, 16.5, 1, 20.5, 0, 1], color: "#faf6ea", allergens: ["leche"], source: "referencia" },
  creamCheese: { name: "Queso crema", per100: [342, 6, 4.1, 34, 0, 3.2], color: "#f8f4ea", allergens: ["leche"], source: "referencia" },
  greekYogurt: { name: "Yogurt griego sin lactosa", per100: [75, 9.5, 4, 2, 0, 3.5], color: "#fafaf6", allergens: ["leche"], allergenNotes: { leche: "sin lactosa, pero es leche" }, source: "referencia" },

  gfRiceBread: { name: "Pan de arroz gluten free", per100: [255, 4.5, 46, 5.5, 3.5, 3], color: "#e2c48f", source: "estimado", pending: "Confirmar con el proveedor si lleva huevo o leche" },
  gfBun: { name: "Pan sin gluten tipo hamburguesa", per100: [265, 5, 45, 6.5, 4, 4], color: "#d9ad6c", source: "estimado", pending: "Confirmar con el proveedor si lleva huevo o leche" },
  gfRiceQuinoaBread: { name: "Pan sin gluten de arroz y quinua", per100: [255, 5.5, 45, 5.5, 4.5, 3], color: "#d6b07a", source: "estimado", pending: "Confirmar con el proveedor si lleva huevo o leche" },
  ketoBread: { name: "Pan keto de almendra y psyllium", per100: [285, 12, 15, 21, 12, 1.5], color: "#c99a62", allergens: ["frutos-secos", "huevo"], allergenNotes: { "frutos-secos": "harina de almendra" }, source: "estimado", pending: PENDING_RECIPE },
  yucaWaffle: { name: "Waffle de yuca con queso", per100: [240, 6.5, 34, 8.5, 1.5, 1], color: "#e4bd72", allergens: ["leche", "huevo"], source: "estimado", pending: PENDING_RECIPE },
  proteinOatWaffle: { name: "Waffle de avena con proteína", per100: [227, 13.6, 25.5, 7.3, 3.6, 1.5], color: "#d1a565", allergens: ["huevo", "leche"], source: "estimado", pending: PENDING_RECIPE },
  frenchToastBread: { name: "Pan gluten free bañado en huevo y canela", per100: [230, 7, 32, 8, 2.5, 3], color: "#d49a52", allergens: ["huevo"], source: "estimado", pending: PENDING_RECIPE },
  pastaGF: { name: "Pasta sin gluten", per100: [150, 3, 32, 1, 1.5, 0.5], color: "#f1dfaa", source: "referencia" },
  quinoa: { name: "Quinoa", per100: [120, 4.4, 21.3, 1.9, 2.8, 0.9], color: "#d8bf8c", source: "referencia" },
  crunchyQuinoa: { name: "Quinoa crocante", per100: [390, 13, 66, 7, 7, 2], color: "#c7a167", source: "estimado" },
  oats: { name: "Avena gluten free", per100: [379, 13.2, 67.7, 6.5, 10.1, 1], color: "#d9c7a2", source: "referencia" },
  granolaKeto: { name: "Granola keto", per100: [560, 15, 15, 46, 11, 2.5], color: "#b98d58", allergens: ["frutos-secos"], allergenNotes: { "frutos-secos": "nueces" }, source: "estimado", pending: PENDING_SUPPLIER },
  chia: { name: "Chía", per100: [486, 16.5, 42.1, 30.7, 34.4, 0], color: "#4d4a45", source: "referencia" },

  banana: { name: "Banano", per100: [89, 1.1, 22.8, 0.3, 2.6, 12.2], color: "#f1da86", source: "referencia" },
  strawberry: { name: "Fresas", per100: [32, 0.7, 7.7, 0.3, 2, 4.9], color: "#e0453d", source: "referencia" },
  blueberry: { name: "Arándanos", per100: [57, 0.7, 14.5, 0.3, 2.4, 10], color: "#3a3d75", source: "referencia" },
  greenApple: { name: "Manzana verde", per100: [52, 0.3, 13.8, 0.2, 2.4, 10.4], color: "#b7d579", source: "referencia" },
  cherryTomato: { name: "Tomates perla", per100: [18, 0.9, 3.9, 0.2, 1.2, 2.6], color: "#e5432e", source: "referencia" },
  dates: { name: "Dátiles", per100: [282, 2.5, 75, 0.4, 8, 63], color: "#6a3a21", source: "referencia" },
  acai: { name: "Açaí orgánico sin azúcar", per100: [65, 1, 6, 4.5, 3, 0], color: "#4a1e3e", source: "referencia" },
  berryJam: { name: "Mermelada de frutos rojos con alulosa", per100: [60, 0.8, 13, 0.4, 4, 7], color: "#781e3c", source: "estimado" },
  mixedGreens: { name: "Mezclum", per100: [17, 1.4, 3, 0.2, 2, 0.8], color: "#5e8a3a", source: "referencia" },
  sprouts: { name: "Brotes", per100: [30, 3, 4, 0.6, 1.8, 0.3], color: "#8dbb5a", source: "referencia" },
  mint: { name: "Menta", per100: [44, 3.3, 8.4, 0.7, 6.8, 0], color: "#4f8f4a", source: "referencia" },
  sundriedTomato: { name: "Tomates deshidratados", per100: [258, 14, 56, 3, 12, 38], color: "#9c2f22", traces: ["sulfitos"], source: "referencia" },
  caramelizedOnion: { name: "Cebolla caramelizada sin azúcar", per100: [55, 1.2, 11, 1, 1.8, 6.5], color: "#b9844a", source: "estimado" },
  chickpeasCrunchy: { name: "Garbanzos crocantes", per100: [395, 19, 55, 9, 15, 6], color: "#d1a259", source: "estimado" },

  peanutButter: { name: "Mantequilla de maní", per100: [588, 25, 20, 50, 6, 9], color: "#ad773c", allergens: ["mani"], source: "referencia" },
  almondButter: { name: "Crema de almendras", per100: [614, 21, 19, 56, 10, 4.4], color: "#c3986a", allergens: ["frutos-secos"], source: "referencia" },
  pistachioCream: { name: "Crema de pistacho", per100: [570, 20, 24, 46, 9, 6], color: "#9aad5a", allergens: ["frutos-secos"], source: "estimado", pending: PENDING_SUPPLIER },
  cinnamonCream: { name: "Crema de canela sin azúcar", per100: [470, 9, 30, 36, 5, 2], color: "#b5794a", source: "estimado", pending: "Receta y alérgenos por confirmar con el proveedor" },
  nutellaSF: { name: "Nutella sin azúcar", per100: [500, 7, 48, 34, 7, 2], color: "#5a3324", allergens: ["frutos-secos", "leche"], allergenNotes: { "frutos-secos": "avellana" }, source: "estimado", pending: PENDING_SUPPLIER },
  butterCookie: { name: "Crema de galleta de mantequilla", per100: [520, 5, 56, 31, 2, 8], color: "#c79a5e", allergens: ["leche"], source: "estimado", pending: "Receta y alérgenos por confirmar con el proveedor" },
  almondCondensed: { name: "Lecherita de almendras", per100: [320, 6, 42, 15, 3, 2], color: "#efe2c8", allergens: ["frutos-secos"], source: "estimado", pending: PENDING_SUPPLIER },
  chocomani: { name: "Chocomaní", per100: [570, 21, 26, 45, 8, 6], color: "#5e3a24", allergens: ["mani"], source: "estimado", pending: PENDING_SUPPLIER },
  saltedCaramel: { name: "Caramelo salado sin azúcar", per100: [190, 1, 45, 9, 0, 0], color: "#c6823a", source: "estimado", pending: PENDING_SUPPLIER },
  sfChocolate: { name: "Chocolate semiamargo sin azúcar", per100: [480, 7, 50, 38, 12, 1], color: "#3a2219", traces: ["leche"], source: "estimado", pending: PENDING_SUPPLIER },
  agave: { name: "Miel de agave orgánica", per100: [310, 0, 76, 0, 0.2, 68], color: "#d99a2b", addedSugar: true, source: "referencia" },
  honey: { name: "Miel de abejas", per100: [304, 0.3, 82, 0, 0.2, 82], color: "#e0a526", addedSugar: true, source: "referencia" },
  walnuts: { name: "Nueces", per100: [654, 15.2, 13.7, 65.2, 6.7, 2.6], color: "#9c7048", allergens: ["frutos-secos"], source: "referencia" },
  nutPowder: { name: "Polvo de nueces", per100: [654, 15.2, 13.7, 65.2, 6.7, 2.6], color: "#b88a5d", allergens: ["frutos-secos"], source: "referencia" },
  candiedWalnuts: { name: "Nueces garrapiñadas con alulosa", per100: [610, 14, 18, 58, 6.5, 2.6], color: "#8a5a2b", allergens: ["frutos-secos"], source: "estimado" },
  sunflowerSeeds: { name: "Semillas de girasol", per100: [584, 20.8, 20, 51.5, 8.6, 2.6], color: "#cbb992", source: "referencia" },
  almonds: { name: "Almendras", per100: [579, 21.2, 21.6, 49.9, 12.5, 4.4], color: "#c99b6b", allergens: ["frutos-secos"], source: "referencia" },
  cacaoNibs: { name: "Nibs de cacao", per100: [600, 13, 34, 46, 30, 1.5], color: "#4a2a1d", source: "referencia" },
  cookieCrumble: { name: "Crumble de galleta NY gluten free", per100: [450, 9, 40, 29, 5, 3], color: "#c08b55", allergens: ["frutos-secos", "huevo"], source: "estimado", pending: PENDING_RECIPE },
  guacamole: { name: "Guacamole", per100: [155, 2, 8.5, 14, 6.5, 0.7], color: "#8caf49", source: "referencia" },
  hummusBeet: { name: "Hummus de remolacha", per100: [160, 5.5, 14, 9, 4.5, 3.5], color: "#ad2459", allergens: ["sesamo"], allergenNotes: { sesamo: "tahini" }, source: "estimado" },
  pesto: { name: "Pesto artesanal", per100: [450, 5, 5, 46, 1.5, 0.8], color: "#4d7a2e", allergens: ["leche", "frutos-secos"], allergenNotes: { leche: "queso", "frutos-secos": "nueces o piñones" }, source: "estimado", pending: "Confirmar si lleva queso y frutos secos" },
  pomodoro: { name: "Salsa pomodoro sin azúcar", per100: [38, 1.4, 6, 1, 1.6, 3.8], color: "#c9362a", source: "referencia" },
  truffleOil: { name: "Aceite de oliva trufado", per100: [884, 0, 0, 100, 0, 0], color: "#c9b25c", source: "referencia" },
  oliveOil: { name: "Aceite de oliva", per100: [884, 0, 0, 100, 0, 0], color: "#b8a640", source: "referencia" },
  balsamic: { name: "Reducción balsámica", per100: [250, 0.5, 60, 0, 0, 55], color: "#3a1c16", allergens: ["sulfitos"], allergenNotes: { sulfitos: "vinagre balsámico" }, addedSugar: true, source: "referencia" },
  cilantroDressing: { name: "Vinagreta de yogurt griego y cilantro", per100: [115, 4, 4.5, 9, 0.3, 3], color: "#cfe0b2", allergens: ["leche"], allergenNotes: { leche: "yogurt griego" }, source: "estimado" },
  truffleDressing: { name: "Vinagreta trufada de yogurt", per100: [155, 3.5, 4, 14, 0, 3], color: "#eee4cf", allergens: ["leche"], allergenNotes: { leche: "yogurt" }, source: "estimado" },
  houseSauce: { name: "Salsa de la casa (yogurt griego y mostaza dijon)", per100: [110, 5, 6, 7, 0.5, 4], color: "#ecd9a0", allergens: ["leche", "mostaza"], allergenNotes: { leche: "yogurt griego", mostaza: "dijon" }, source: "estimado" },
  bbq: { name: "Toque BBQ", per100: [120, 1, 28, 0.5, 1, 10], color: "#6e2a1a", source: "estimado", pending: "Confirmar si la salsa es sin azúcar" },

  iceCream: { name: "Well Iced Cream", per100: [125, 5, 13, 6, 3, 1.5], color: "#f4ecdc", allergens: ["frutos-secos"], allergenNotes: { "frutos-secos": "leche de almendras" }, source: "estimado", pending: "Confirmar la fuente de los 7 g de proteína" },
  nyCookie: { name: "NY Cookie gluten free", per100: [440, 10, 38, 28, 6, 3], color: "#c58f57", allergens: ["frutos-secos", "huevo"], traces: ["leche"], source: "estimado", pending: PENDING_RECIPE },
  skilletCookie: { name: "Galleta caliente con chocolate sin azúcar", per100: [450, 9, 40, 29, 6, 3], color: "#a56c3c", allergens: ["frutos-secos", "huevo"], traces: ["leche"], source: "estimado", pending: PENDING_RECIPE },
  ketoDonut: { name: "Keto donut de almendra, coco y colágeno", per100: [345, 13.3, 12, 26.5, 7, 1.5], color: "#6b4029", allergens: ["frutos-secos", "huevo"], traces: ["leche"], source: "estimado", pending: PENDING_RECIPE },
  ketoTruffle: { name: "Trufa keto de almendra, pistacho y pecana", per100: [560, 14, 18, 48, 8, 3], color: "#7d5a3a", allergens: ["frutos-secos"], source: "estimado" },
} as const satisfies Record<string, IngredientSpec>;

export type IngredientId = keyof typeof INGREDIENTS;

export type Ingredient = IngredientSpec & { id: IngredientId };

export function getIngredient(id: IngredientId): Ingredient {
  return { id, ...(INGREDIENTS[id] as IngredientSpec) };
}

export const WELLDOSE_LABEL = {
  serving: 30,
  servingNote: "1 porción (30 g) en 240 ml",
  kcal: 108,
  protein: 25,
  carbs: 2,
  fat: 0,
  sugars: 0,
  sodium: 95,
  calcium: 89,
  ingredients:
    "Proteína de suero de leche aislada, proteína de suero hidrolizada, colágeno hidrolizado, albúmina de huevo, avena en polvo, sabor idéntico al natural de vainilla, goma xantán, Ganoderma lucidum, fruto del monje y sucralosa, lactasa y papaína.",
  allergens: "Leche, avena y albúmina de huevo. Puede contener trazas de soya, trigo y maní.",
  registry: "RSA-0022922-2022",
} as const;
