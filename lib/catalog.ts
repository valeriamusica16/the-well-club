import type { IngredientId } from "@/lib/ingredients";

export type RecipeItem = { id: IngredientId; g: number };

export type Option = {
  id: string;
  label: string;
  detail?: string;
  price?: number;
  items?: RecipeItem[];
};

export type OptionGroup = {
  id: string;
  label: string;
  hint?: string;
  min: number;
  max: number;
  defaults?: string[];
  options: Option[];
};

export type CategoryId = "drinks" | "entradas" | "brunch" | "sandwiches" | "salads" | "sweet";

export type Category = {
  id: CategoryId;
  label: string;
  anchor: string;
  description: string;
};

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  serving: string;
  description: string;
  benefit?: string;
  statedProtein?: number;
  base: RecipeItem[];
  groups?: OptionGroup[];
};

export const CATEGORIES: Category[] = [
  {
    id: "drinks",
    label: "Drinks",
    anchor: "drinks",
    description: "Bebidas funcionales diseñadas para nutrir, energizar y elevar tu día. Clean, sin azúcar y con beneficios reales.",
  },
  {
    id: "entradas",
    label: "Entradas",
    anchor: "entradas",
    description: "Platos para empezar bien: ligeros, intencionales y llenos de sabor.",
  },
  {
    id: "brunch",
    label: "Brunch & Bowls",
    anchor: "brunch--bowls",
    description: "Nuestro core: bowls y brunches balanceados, ricos en proteína y superfoods para empezar o recargar tu día.",
  },
  {
    id: "sandwiches",
    label: "Sandwiches",
    anchor: "sandwiches",
    description: "Sandwiches hechos con ingredientes reales, pensados para satisfacer de forma balanceada.",
  },
  {
    id: "salads",
    label: "Salads & Arma tu plato",
    anchor: "salads--arma-tu-plato",
    description: "Frescura y balance. Elige, combina y crea un plato con ingredientes reales y nutritivos.",
  },
  {
    id: "sweet",
    label: "The sweet side",
    anchor: "the-sweet-side",
    description: "Postres sin azúcar, low carb y gluten free. Opciones keto pensadas para disfrutar sin salirte de tu balance.",
  },
];

const r = (id: IngredientId, g: number): RecipeItem => ({ id, g });

const PRO_TEMPERATURE: OptionGroup = {
  id: "temperatura",
  label: "¿Cómo lo quieres?",
  min: 1,
  max: 1,
  options: [
    { id: "iced", label: "Iced 16 oz", detail: "20 g de proteína", items: [r("almondMilk", 300), r("welldose", 24)] },
    { id: "hot", label: "Hot", detail: "10 g de proteína", items: [r("almondMilk", 240), r("welldose", 12)] },
    { id: "iced-sin", label: "Iced sin prote", items: [r("almondMilk", 300)] },
    { id: "hot-sin", label: "Hot sin prote", items: [r("almondMilk", 240)] },
  ],
};

const PROTEIN_BOOST: OptionGroup = {
  id: "extra",
  label: "Suma proteína",
  hint: "Adiciones de la carta",
  min: 0,
  max: 1,
  options: [
    { id: "scoop", label: "Scoop Welldose", detail: "25 g de proteína", price: 14000, items: [r("welldose", 30)] },
    { id: "vegana", label: "Proteína vegana 3333", detail: "22 g · arveja y arroz", price: 12000, items: [r("vegan3333", 30)] },
  ],
};

function spreadGroup(grams: number, extras: { cookie?: boolean; condensed?: boolean } = {}, defaultId = "almendras"): OptionGroup {
  const options: Option[] = [
    { id: "almendras", label: "Crema de almendras", items: [r("almondButter", grams)] },
    { id: "canela", label: "Crema de canela sin azúcar", price: 4000, items: [r("cinnamonCream", grams)] },
    { id: "pistacho", label: "Crema de pistacho", price: 4000, items: [r("pistachioCream", grams)] },
  ];
  if (extras.cookie) options.push({ id: "galleta", label: "Galleta de mantequilla", price: 4000, items: [r("butterCookie", grams)] });
  if (extras.condensed) options.push({ id: "lecherita", label: "Lecherita de almendras", items: [r("almondCondensed", grams)] });
  options.push(
    { id: "mani", label: "Mantequilla de maní", items: [r("peanutButter", grams)] },
    { id: "nutella", label: "Nutella sin azúcar", price: 2000, items: [r("nutellaSF", grams)] },
  );
  return { id: "spread", label: "Elige tu spread", min: 1, max: 1, defaults: [defaultId], options };
}

const BOWL_FLAVOR: OptionGroup = {
  id: "flavor",
  label: "Elige tu flavor",
  min: 1,
  max: 1,
  defaults: ["plain"],
  options: [
    { id: "cocoa", label: "Cocoa", price: 3000, items: [r("cocoa", 6)] },
    { id: "matcha", label: "Matcha", price: 3000, items: [r("matcha", 3)] },
    { id: "plain", label: "Plain" },
  ],
};

function breadGroup(grams: number, base: "gfRiceBread" | "gfBun" | "gfRiceQuinoaBread" = "gfRiceBread"): OptionGroup {
  const baseLabel = base === "gfRiceBread" ? "Arroz gluten free" : base === "gfBun" ? "Sin gluten tipo hamburguesa" : "Arroz y quinua sin gluten";
  return {
    id: "pan",
    label: "Elige tu pan",
    min: 1,
    max: 1,
    options: [
      { id: "base", label: baseLabel, items: [r(base, grams)] },
      { id: "keto", label: "Keto de almendra y psyllium", price: 9000, items: [r("ketoBread", grams)] },
    ],
  };
}

export const SALAD_PROTEIN: OptionGroup = {
  id: "proteina",
  label: "Elige tu proteína",
  min: 0,
  max: 1,
  defaults: ["pollo"],
  options: [
    { id: "pollo", label: "Pollo cocinado", detail: "180 g", items: [r("chicken", 180)] },
    { id: "salmon", label: "Salmón ahumado", detail: "100 g", price: 11000, items: [r("salmon", 100)] },
    { id: "tortas", label: "Tortas de lentejas y setas", detail: "2 unidades", items: [r("lentilPatty", 140)] },
  ],
};

const SALAD_CARB: OptionGroup = {
  id: "carb",
  label: "Adiciona un carb",
  hint: "Opcional",
  min: 0,
  max: 1,
  options: [
    { id: "pasta", label: "Pasta trufada", price: 6000, items: [r("pastaGF", 150), r("truffleOil", 4)] },
    { id: "quinoa", label: "Quinoa", price: 8000, items: [r("quinoa", 150)] },
  ],
};

const WELL_SALAD: OptionGroup = {
  id: "acompanamiento",
  label: "Acompáñalo",
  hint: "Opcional",
  min: 0,
  max: 1,
  options: [
    {
      id: "well-salad",
      label: "Well Salad",
      detail: "Mezclum, tomate perla, feta y girasol",
      price: 7000,
      items: [r("mixedGreens", 40), r("cherryTomato", 30), r("feta", 20), r("sunflowerSeeds", 8), r("cilantroDressing", 20)],
    },
  ],
};

export const PLATE_GROUPS: OptionGroup[] = [
  SALAD_PROTEIN,
  {
    id: "carb",
    label: "Elige un carb",
    min: 1,
    max: 1,
    defaults: ["quinoa"],
    options: [
      { id: "pasta", label: "Pasta trufada", detail: "Pasta sin gluten y aceite trufado", items: [r("pastaGF", 150), r("truffleOil", 5)] },
      { id: "quinoa", label: "Quinoa con nueces y dátiles", items: [r("quinoa", 150), r("walnuts", 10), r("dates", 15)] },
    ],
  },
  {
    id: "frutas",
    label: "Elige dos frutas",
    hint: "Hasta 2",
    min: 1,
    max: 2,
    defaults: ["fresas", "tomates"],
    options: [
      { id: "fresas", label: "Fresas", items: [r("strawberry", 60)] },
      { id: "manzana", label: "Manzana verde", items: [r("greenApple", 60)] },
      { id: "tomates", label: "Tomates perla", items: [r("cherryTomato", 60)] },
    ],
  },
  {
    id: "cream",
    label: "Elige tu cream or cheese",
    min: 1,
    max: 1,
    defaults: ["cottage"],
    options: [
      { id: "guacamole", label: "Guacamole", items: [r("guacamole", 50)] },
      { id: "hummus", label: "Hummus de remolacha", items: [r("hummusBeet", 50)] },
      { id: "cottage", label: "Queso cottage", items: [r("cottage", 70)] },
      { id: "feta", label: "Queso feta", items: [r("feta", 35)] },
      { id: "stracciatella", label: "Queso stracciatella", items: [r("stracciatella", 50)] },
    ],
  },
  {
    id: "nuts",
    label: "Elige dos nuts",
    hint: "Hasta 2",
    min: 1,
    max: 2,
    defaults: ["garbanzos", "girasol"],
    options: [
      { id: "datiles", label: "Dátiles", items: [r("dates", 20)] },
      { id: "garbanzos", label: "Garbanzos crocantes", items: [r("chickpeasCrunchy", 20)] },
      { id: "garrapinadas", label: "Nueces garrapiñadas", items: [r("candiedWalnuts", 15)] },
      { id: "polvo", label: "Polvo de nueces", items: [r("nutPowder", 10)] },
      { id: "quinoa-crocante", label: "Quinoa crocante", items: [r("crunchyQuinoa", 15)] },
      { id: "girasol", label: "Semillas de girasol", items: [r("sunflowerSeeds", 10)] },
    ],
  },
  {
    id: "vinagreta",
    label: "Elige tu vinagreta",
    min: 1,
    max: 1,
    defaults: ["cilantro"],
    options: [
      { id: "balsamica", label: "Reducción balsámica", items: [r("balsamic", 15)] },
      { id: "cilantro", label: "Vinagreta de cilantro", items: [r("cilantroDressing", 35)] },
      { id: "trufada", label: "Vinagreta trufada", items: [r("truffleDressing", 35)] },
    ],
  },
];

const ICE_CREAM_FLAVOR: OptionGroup = {
  id: "sabor",
  label: "Elige tu sabor",
  min: 1,
  max: 1,
  defaults: ["vainilla"],
  options: [
    { id: "choco", label: "Choco avellana", price: 4000, items: [r("cocoa", 5), r("nutellaSF", 12)] },
    { id: "mix", label: "Mix", price: 2000, items: [r("cocoa", 3), r("nutellaSF", 6)] },
    { id: "vainilla", label: "Vainilla" },
  ],
};

const ICE_CREAM_TOPPINGS: OptionGroup = {
  id: "toppings",
  label: "Toppings",
  hint: "Hasta 10",
  min: 0,
  max: 10,
  options: [
    { id: "almendras", label: "Almendras", price: 4000, items: [r("almonds", 15)] },
    { id: "arandanos", label: "Arándanos", price: 5000, items: [r("blueberry", 40)] },
    { id: "banano", label: "Banano", price: 2500, items: [r("banana", 50)] },
    { id: "caramelo", label: "Caramelo salado", price: 5000, items: [r("saltedCaramel", 15)] },
    { id: "chocomani", label: "Chocomaní", price: 6000, items: [r("chocomani", 15)] },
    { id: "crumble", label: "Crumble de galleta", price: 6000, items: [r("cookieCrumble", 20)] },
    { id: "crema-almendra", label: "Crema de almendra", price: 6000, items: [r("almondButter", 15)] },
    { id: "crema-cinnamon", label: "Crema de cinnamon", price: 7000, items: [r("cinnamonCream", 15)] },
    { id: "crema-pistacho", label: "Crema de pistacho", price: 8000, items: [r("pistachioCream", 15)] },
    { id: "fresa", label: "Fresa", price: 4000, items: [r("strawberry", 50)] },
    { id: "granola", label: "Granola keto", price: 5000, items: [r("granolaKeto", 20)] },
    { id: "lecherita", label: "Lecherita de almendras", price: 5000, items: [r("almondCondensed", 15)] },
    { id: "mani", label: "Mantequilla de maní", price: 5000, items: [r("peanutButter", 15)] },
    { id: "chocolate", label: "Chocolate semiamargo sin azúcar", price: 6000, items: [r("sfChocolate", 15)] },
    { id: "mermelada", label: "Mermelada de frutos rojos", price: 6000, items: [r("berryJam", 20)] },
    { id: "agave", label: "Miel de agave orgánica", price: 4000, items: [r("agave", 10)] },
    { id: "truffles", label: "Mini truffles", price: 7000, items: [r("ketoTruffle", 20)] },
    { id: "nibs", label: "Nibs de cacao", price: 4000, items: [r("cacaoNibs", 8)] },
    { id: "nutella", label: "Nutella sugar free", price: 7000, items: [r("nutellaSF", 15)] },
    { id: "polvo", label: "Polvo de nueces", price: 5000, items: [r("nutPowder", 10)] },
  ],
};

function yogurtAddon(grams: number): OptionGroup {
  return {
    id: "yogurt",
    label: "Adiciona yogurt griego",
    hint: "Opcional",
    min: 0,
    max: 1,
    options: [{ id: "yogurt", label: "Yogurt griego sin lactosa", price: 7000, items: [r("greekYogurt", grams)] }],
  };
}

function flavorOnly(id: string, labels: string[], defaultIndex = 0): OptionGroup {
  const options = labels.map((label) => ({ id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"), label }));
  return { id, label: "Elige tu sabor", min: 1, max: 1, defaults: [options[defaultIndex].id], options };
}

const PRO_DRINK = (slug: string, name: string, price: number, flavor: RecipeItem[], description: string, benefit: string): Product => ({
  slug,
  name,
  category: "drinks",
  price,
  serving: "Iced 16 oz o Hot",
  description,
  benefit,
  statedProtein: 20,
  base: flavor,
  groups: [PRO_TEMPERATURE, PROTEIN_BOOST],
});

const SMOOTHIE_BASE = [r("almondMilk", 250), r("welldose", 24)];

export const PRODUCTS: Product[] = [
  PRO_DRINK(
    "prolatte-ganoderma-iced-or-hot",
    "Pro/Latte Ganoderma",
    25000,
    [r("espresso", 60), r("ganoderma", 1)],
    "Leche de almendras, proteína hidrolizada isolatada (20g) y café con extracto de Ganoderma.",
    "Fortalece el sistema inmunológico.",
  ),
  PRO_DRINK(
    "promocca-ganoderma-iced-or-hot",
    "Pro/Mocca Ganoderma",
    25000,
    [r("espresso", 60), r("cocoa", 6), r("ganoderma", 1)],
    "Leche de almendras, proteína hidrolizada isolatada (20g) y mocca con extracto de Ganoderma.",
    "Fortalece el sistema inmunológico.",
  ),
  PRO_DRINK(
    "promatcha-iced-or-hot",
    "Pro/Matcha",
    24000,
    [r("matcha", 3)],
    "Leche de almendras, proteína hidrolizada isolatada (20g) y matcha.",
    "Energía, enfoque mental y potente antioxidante.",
  ),
  PRO_DRINK(
    "progolden-iced-or-hot",
    "Pro/Golden",
    23000,
    [r("padamGolden", 6)],
    "Leche de almendras, proteína hidrolizada isolatada (20g) y golden Padam.",
    "Antiinflamatorio y calma.",
  ),
  PRO_DRINK(
    "prochai-iced-or-hot",
    "Pro/Chai",
    23000,
    [r("padamChai", 6)],
    "Leche de almendras, proteína hidrolizada isolatada (20g) y chai Padam.",
    "Energía suave y digestión.",
  ),
  PRO_DRINK(
    "problue-iced-or-hot",
    "Pro/Blue",
    24000,
    [r("padamBlue", 5)],
    "Leche de almendras, proteína hidrolizada isolatada (20g) y Buddhi blue Padam.",
    "Mejora el rendimiento mental y físico.",
  ),
  {
    slug: "classic-smoothie",
    name: "Classic Smoothie",
    category: "drinks",
    price: 27000,
    serving: "16 oz",
    description: "Leche de almendras, proteína hidrolizada isolatada (20g), banano, avena gluten free y crema de maní o de tu preferencia.",
    benefit: "Energía sostenida y alta saciedad.",
    statedProtein: 20,
    base: [...SMOOTHIE_BASE, r("banana", 100), r("oats", 30)],
    groups: [spreadGroup(16, {}, "mani"), PROTEIN_BOOST],
  },
  {
    slug: "purple-smoothie",
    name: "Purple Smoothie",
    category: "drinks",
    price: 26000,
    serving: "16 oz",
    description: "Leche de almendras, proteína hidrolizada isolatada (20g) y arándanos.",
    benefit: "Alto en antioxidantes.",
    statedProtein: 20,
    base: [...SMOOTHIE_BASE, r("blueberry", 130)],
    groups: [PROTEIN_BOOST],
  },
  {
    slug: "pink-smoothie",
    name: "Pink Smoothie",
    category: "drinks",
    price: 25000,
    serving: "16 oz",
    description: "Leche de almendras, proteína hidrolizada isolatada (20g) y fresas.",
    benefit: "Ligero y antioxidante.",
    statedProtein: 20,
    base: [...SMOOTHIE_BASE, r("strawberry", 160)],
    groups: [PROTEIN_BOOST],
  },
  {
    slug: "pink-glow",
    name: "Pink Glow",
    category: "drinks",
    price: 25000,
    serving: "16 oz",
    description: "Leche de almendras, proteína hidrolizada isolatada (20g), Pink Glow Padam. Yogurt griego para decorar.",
    benefit: "Apoya la regeneración celular y ayuda a combatir el estrés oxidativo de la piel.",
    statedProtein: 20,
    base: [...SMOOTHIE_BASE, r("padamPink", 8), r("greekYogurt", 30)],
    groups: [PROTEIN_BOOST],
  },
  {
    slug: "banana-coffee-smoothie",
    name: "Banana Coffee Smoothie",
    category: "drinks",
    price: 27000,
    serving: "16 oz",
    description: "Leche de almendras, proteína hidrolizada isolatada (20g), café, banano y mantequilla de maní.",
    benefit: "Energizante y muy saciante.",
    statedProtein: 20,
    base: [...SMOOTHIE_BASE, r("espresso", 30), r("banana", 100), r("peanutButter", 16)],
    groups: [PROTEIN_BOOST],
  },
  {
    slug: "choco-banana-smoothie",
    name: "Choco Banana Smoothie",
    category: "drinks",
    price: 27000,
    serving: "16 oz",
    description: "Leche de almendras, proteína hidrolizada isolatada (20g), cacao, banano y chocomani.",
    benefit: "Apoya la recuperación y mejora el ánimo.",
    statedProtein: 20,
    base: [...SMOOTHIE_BASE, r("cocoa", 8), r("banana", 100), r("chocomani", 16)],
    groups: [PROTEIN_BOOST],
  },
  {
    slug: "bluerise-smoothie",
    name: "Bluerise Smoothie",
    category: "drinks",
    price: 27000,
    serving: "16 oz",
    description: "Leche de almendras, proteína hidrolizada isolatada (20g), Buddhi Blue Padam, banano y arándanos.",
    benefit: "Antioxidantes y claridad para tu día.",
    statedProtein: 20,
    base: [...SMOOTHIE_BASE, r("padamBlue", 5), r("banana", 80), r("blueberry", 70)],
    groups: [PROTEIN_BOOST],
  },
  {
    slug: "cinnamon-smoothie",
    name: "Cinnamon Smoothie",
    category: "drinks",
    price: 28000,
    serving: "16 oz",
    description: "Leche de almendras, proteína hidrolizada isolatada (20g), canela, banano, avena y cinnamon cream.",
    benefit: "Energía estable con un toque reconfortante.",
    statedProtein: 20,
    base: [...SMOOTHIE_BASE, r("cinnamon", 2), r("banana", 100), r("oats", 25), r("cinnamonCream", 16)],
    groups: [PROTEIN_BOOST],
  },
  {
    slug: "matcha-cream-smoothie",
    name: "Matcha Cream Smoothie",
    category: "drinks",
    price: 27000,
    serving: "16 oz",
    description: "Leche de almendras, proteína hidrolizada isolatada (20g), matcha, espirulina y banano.",
    benefit: "Energía estable con soporte detox y enfoque.",
    statedProtein: 20,
    base: [...SMOOTHIE_BASE, r("matcha", 3), r("spirulina", 3), r("banana", 100)],
    groups: [PROTEIN_BOOST],
  },
  {
    slug: "malteada-de-proteina",
    name: "Malteada de Proteína",
    category: "drinks",
    price: 27000,
    serving: "16 oz",
    description: "Leche de almendras, proteína hidrolizada isolatada (25g) y el spread de tu preferencia.",
    benefit: "Ideal para recuperación y antojo funcional.",
    statedProtein: 25,
    base: [r("almondMilk", 280), r("welldose", 30)],
    groups: [spreadGroup(22, { cookie: true }), PROTEIN_BOOST],
  },
  {
    slug: "caramel-salty-latte",
    name: "Caramel Salty Latte",
    category: "drinks",
    price: 23000,
    serving: "16 oz",
    description: "Leche de almendras, café, proteína isolatada (20g) y caramelo salado sin azúcar y sin lactosa.",
    statedProtein: 20,
    base: [r("almondMilk", 280), r("espresso", 60), r("welldose", 24), r("saltedCaramel", 20)],
    groups: [PROTEIN_BOOST],
  },
  {
    slug: "the-real-green-juice",
    name: "The Real Green Juice",
    category: "drinks",
    price: 15000,
    serving: "Personal",
    description: "Pepino, apio, jengibre, espinaca, limón y mix de superfood y adaptógenos by SHINY.",
    base: [r("greenJuice", 350), r("shinyMix", 5)],
  },
  {
    slug: "lemon-coffee",
    name: "Lemon Coffee",
    category: "drinks",
    price: 12000,
    serving: "Personal",
    description: "Café con ganoderma frío con zumo de limón natural y alulosa.",
    base: [r("coldBrewGanoderma", 300), r("lemonJuice", 20), r("allulose", 10)],
  },
  {
    slug: "cappuccino",
    name: "Cappuccino",
    category: "drinks",
    price: 11000,
    serving: "Personal",
    description: "Espresso con leche texturizada. Elige leche deslactosada o bebida de almendras.",
    base: [r("espresso", 60)],
    groups: [
      {
        id: "leche",
        label: "Elige tu leche",
        min: 1,
        max: 1,
        options: [
          { id: "deslactosada", label: "Leche deslactosada", items: [r("lactoseFreeMilk", 180)] },
          { id: "almendras", label: "Bebida de almendras", items: [r("almondMilk", 180)] },
        ],
      },
    ],
  },
  {
    slug: "americano",
    name: "Americano",
    category: "drinks",
    price: 7000,
    serving: "Personal",
    description: "Espresso doble alargado con agua caliente.",
    base: [r("espresso", 60)],
  },
  {
    slug: "espresso",
    name: "Espresso",
    category: "drinks",
    price: 4500,
    serving: "Personal o doble",
    description: "Café espresso.",
    base: [],
    groups: [
      {
        id: "tamano",
        label: "Elige el tamaño",
        min: 1,
        max: 1,
        options: [
          { id: "personal", label: "Personal", items: [r("espresso", 30)] },
          { id: "doble", label: "Doble", items: [r("espresso", 60)] },
        ],
      },
    ],
  },
  {
    slug: "cafe-de-origen-prensado",
    name: "Café de origen prensado",
    category: "drinks",
    price: 9000,
    serving: "Personal",
    description: "Café de origen en prensa francesa, con notas a frambuesa, cremoso, melocotón y vainilla.",
    base: [r("brewedCoffee", 300)],
  },

  {
    slug: "sweet-stracciatella-truffle",
    name: "Sweet Stracciatella Truffle",
    category: "entradas",
    price: 42900,
    serving: "Para compartir",
    description: "Dip de queso stracciatella, polvo de nueces, miel de agave orgánica y aceite de trufa, acompañado de pan tostado gluten free.",
    base: [r("stracciatella", 150), r("nutPowder", 20), r("agave", 15), r("truffleOil", 5)],
    groups: [breadGroup(90)],
  },
  {
    slug: "provolone-al-horno",
    name: "Provolone al horno",
    category: "entradas",
    price: 43900,
    serving: "Para compartir",
    description: "Queso provolone fundido, con tomates deshidratados y reducción de balsámico, acompañado de pan tostado gluten free.",
    base: [r("provolone", 150), r("sundriedTomato", 25), r("balsamic", 15)],
    groups: [breadGroup(90)],
  },
  {
    slug: "formaggio-de-bufala--berries-jam",
    name: "Formaggio de búfala & Berries Jam",
    category: "entradas",
    price: 39900,
    serving: "Para compartir",
    description:
      "Queso formaggio 100% de búfala gratinado al horno, con mermelada natural de frambuesas, arándanos y zarzamoras endulzada con alulosa. Acompañado de pan tostado gluten free.",
    base: [r("buffaloFormaggio", 150), r("berryJam", 40)],
    groups: [breadGroup(90)],
  },
  {
    slug: "burrata",
    name: "Burrata",
    category: "entradas",
    price: 54900,
    serving: "Para compartir",
    description:
      "Burrata con una fresca ensalada de mezclum, fresas, polvo de nueces, nuez garrapiñada con alulosa y un toque de reducción de balsámico, acompañada de pan tostado gluten free.",
    base: [r("burrata", 200), r("mixedGreens", 50), r("strawberry", 60), r("nutPowder", 10), r("candiedWalnuts", 20), r("balsamic", 15)],
    groups: [breadGroup(90)],
  },

  {
    slug: "eggs--waffle",
    name: "Eggs & Waffle",
    category: "brunch",
    price: 23000,
    serving: "Personal",
    description: "Waffle de yuca con queso crema y huevos revueltos, finalizado con brotes.",
    base: [r("yucaWaffle", 120), r("creamCheese", 30), r("egg", 100), r("oliveOil", 3), r("sprouts", 5)],
    groups: [
      {
        id: "guacamole",
        label: "Adiciona guacamole",
        hint: "Opcional",
        min: 0,
        max: 1,
        options: [{ id: "guacamole", label: "Guacamole", price: 4500, items: [r("guacamole", 50)] }],
      },
    ],
  },
  {
    slug: "caserola-pesto",
    name: "Caserola Pesto",
    category: "brunch",
    price: 26900,
    serving: "Personal",
    description: "Huevos cremosos en pesto y queso cottage, finalizado con queso feta y brotes, acompañado de pan tostado gluten free.",
    base: [r("egg", 150), r("pesto", 20), r("cottage", 80), r("feta", 25), r("sprouts", 5)],
    groups: [breadGroup(70)],
  },
  {
    slug: "caserola-pomodoro",
    name: "Caserola Pomodoro",
    category: "brunch",
    price: 26900,
    serving: "Personal",
    description: "Huevos en salsa Pomodoro artesanal sin azúcar, tomates perla y queso cottage, finalizado con brotes, acompañado de pan tostado gluten free.",
    base: [r("egg", 150), r("pomodoro", 150), r("cherryTomato", 60), r("cottage", 80), r("sprouts", 5)],
    groups: [breadGroup(70)],
  },
  {
    slug: "avo-creamy-toast",
    name: "Avo Creamy Toast",
    category: "brunch",
    price: 33900,
    serving: "Personal",
    description: "Tostadas gluten free con hummus de remolacha, guacamole, huevos cocidos, tomates perla y un toque de aceite de oliva trufado, finalizadas con brotes.",
    base: [r("hummusBeet", 50), r("guacamole", 60), r("egg", 100), r("cherryTomato", 40), r("truffleOil", 4), r("sprouts", 5)],
    groups: [breadGroup(100)],
  },
  {
    slug: "sweet-toast",
    name: "Sweet Toast",
    category: "brunch",
    price: 34900,
    serving: "Personal",
    description: "Tostadas gluten free con queso cottage, fresas, arándanos, polvo de nueces y miel de agave orgánica, finalizadas con canela.",
    base: [r("cottage", 120), r("strawberry", 50), r("blueberry", 30), r("nutPowder", 12), r("agave", 15), r("cinnamon", 1)],
    groups: [breadGroup(100)],
  },
  {
    slug: "french-toast",
    name: "French Toast",
    category: "brunch",
    price: 35900,
    serving: "Personal",
    description:
      "Tostada gluten free, fluffy y húmeda, endulzada con canela y alulosa, con crema de cinnamon sugar free, yogurt griego sin lactosa, banano, fresas, arándanos y miel.",
    base: [
      r("frenchToastBread", 140),
      r("cinnamonCream", 20),
      r("greekYogurt", 60),
      r("banana", 50),
      r("strawberry", 40),
      r("blueberry", 30),
      r("honey", 12),
    ],
  },
  {
    slug: "protein-oats-waffle",
    name: "Protein Oats Waffle",
    category: "brunch",
    price: 34000,
    serving: "Personal",
    description: "Waffle de avena con 15g de proteína, banano, fresa, yogurt griego sin lactosa, granola keto, topping a elección, finalizado con chía y canela.",
    statedProtein: 15,
    base: [
      r("proteinOatWaffle", 110),
      r("banana", 60),
      r("strawberry", 50),
      r("greekYogurt", 60),
      r("granolaKeto", 20),
      r("chia", 5),
      r("cinnamon", 1),
    ],
    groups: [spreadGroup(15, { condensed: true })],
  },
  {
    slug: "creamy-oats-bowl",
    name: "Creamy Oats Bowl",
    category: "brunch",
    price: 34000,
    serving: "Personal",
    description:
      "Avena cremosa caliente gluten free, leche de almendras, proteína hidrolizada isolatada (20g), banano, fresa, arándanos, granola keto, topping a elección, finalizado con chía y canela.",
    statedProtein: 20,
    base: [
      r("oats", 50),
      r("almondMilk", 250),
      r("welldose", 24),
      r("banana", 60),
      r("strawberry", 50),
      r("blueberry", 30),
      r("granolaKeto", 20),
      r("chia", 5),
      r("cinnamon", 1),
    ],
    groups: [spreadGroup(15, { cookie: true, condensed: true }), BOWL_FLAVOR],
  },
  {
    slug: "chia-pudding",
    name: "Chia Pudding",
    category: "brunch",
    price: 34000,
    serving: "Personal",
    description:
      "Chía hidratada, leche de almendras, proteína hidrolizada isolatada (20g), banano, fresa, arándanos y granola keto, finalizado con chía y canela.",
    statedProtein: 20,
    base: [
      r("chia", 40),
      r("almondMilk", 220),
      r("welldose", 24),
      r("banana", 60),
      r("strawberry", 50),
      r("blueberry", 30),
      r("granolaKeto", 20),
      r("cinnamon", 1),
    ],
    groups: [BOWL_FLAVOR, yogurtAddon(80)],
  },
  {
    slug: "acai-bowl",
    name: "Acai Bowl",
    category: "brunch",
    price: 34000,
    serving: "Personal",
    description:
      "Acai orgánico sin azúcar, leche de almendras, proteína hidrolizada isolatada (10g), banano, fresa, arándanos y granola keto, finalizado con chía y canela.",
    statedProtein: 10,
    base: [
      r("acai", 200),
      r("almondMilk", 60),
      r("welldose", 12),
      r("banana", 60),
      r("strawberry", 50),
      r("blueberry", 30),
      r("granolaKeto", 25),
      r("chia", 5),
      r("cinnamon", 1),
    ],
  },
  {
    slug: "mini-creamy-oats",
    name: "Mini Creamy Oats",
    category: "brunch",
    price: 24000,
    serving: "Personal",
    description:
      "Avena cremosa caliente gluten free, leche de almendras, proteína hidrolizada isolatada (10g), banano, fresa, arándanos, granola keto, topping a elección, finalizado con chía y canela.",
    statedProtein: 10,
    base: [
      r("oats", 30),
      r("almondMilk", 150),
      r("welldose", 12),
      r("banana", 40),
      r("strawberry", 30),
      r("blueberry", 20),
      r("granolaKeto", 12),
      r("chia", 3),
      r("cinnamon", 1),
    ],
    groups: [
      spreadGroup(10, { cookie: true, condensed: true }),
      BOWL_FLAVOR,
      {
        id: "llevar",
        label: "¿Es para llevar?",
        hint: "Opcional",
        min: 0,
        max: 1,
        options: [{ id: "empaque", label: "Empaque Mini Bowl", price: 800 }],
      },
    ],
  },
  {
    slug: "mini-chia-yogurt",
    name: "Mini Chía Yogurt",
    category: "brunch",
    price: 25000,
    serving: "Personal",
    description:
      "Chía hidratada, leche de almendras, proteína hidrolizada isolatada (10g), yogurt griego sin lactosa, banano, fresa, arándanos y granola keto, finalizado con chía y canela.",
    statedProtein: 10,
    base: [
      r("chia", 25),
      r("almondMilk", 150),
      r("welldose", 12),
      r("greekYogurt", 80),
      r("banana", 40),
      r("strawberry", 30),
      r("blueberry", 20),
      r("granolaKeto", 12),
      r("cinnamon", 1),
    ],
    groups: [BOWL_FLAVOR],
  },
  {
    slug: "fresh-fruit",
    name: "Fresh Fruit",
    category: "brunch",
    price: 18000,
    serving: "Personal",
    description: "Base de mermelada de frutos rojos sin azúcar, manzana verde, arándanos, fresa y banano.",
    base: [r("berryJam", 50), r("greenApple", 80), r("blueberry", 50), r("strawberry", 80), r("banana", 80)],
    groups: [yogurtAddon(100)],
  },

  {
    slug: "pesto-caprese-sandwich",
    name: "Pesto Caprese Sandwich",
    category: "sandwiches",
    price: 30900,
    serving: "Personal",
    description:
      "Pan sin gluten tipo hamburguesa, queso crema, pesto artesanal, mezclum, queso stracciatella, tomates perla y reducción balsámica, finalizado con brotes.",
    base: [r("creamCheese", 25), r("pesto", 15), r("mixedGreens", 20), r("stracciatella", 60), r("cherryTomato", 50), r("balsamic", 10), r("sprouts", 5)],
    groups: [
      breadGroup(110, "gfBun"),
      {
        id: "proteina",
        label: "Adiciona una proteína",
        hint: "Opcional",
        min: 0,
        max: 1,
        options: [
          { id: "pollo", label: "Pollo", price: 17000, items: [r("chicken", 120)] },
          { id: "pavo", label: "Pechuga de pavo smoke", price: 17500, items: [r("turkey", 100)] },
          { id: "roast-beef", label: "Roast beef pimienta mostaza", price: 16000, items: [r("roastBeef", 100)] },
          { id: "salmon", label: "Salmón ahumado", price: 23000, items: [r("salmon", 100)] },
        ],
      },
      WELL_SALAD,
    ],
  },
  {
    slug: "chicken-pesto-caprese-sandwich",
    name: "Chicken Pesto Caprese Sandwich",
    category: "sandwiches",
    price: 38900,
    serving: "Personal",
    description:
      "Pan sin gluten tipo hamburguesa, queso crema, pesto artesanal, mezclum, pollo, queso stracciatella, tomates perla y reducción balsámica, finalizado con brotes.",
    base: [
      r("creamCheese", 25),
      r("pesto", 15),
      r("mixedGreens", 20),
      r("chicken", 120),
      r("stracciatella", 60),
      r("cherryTomato", 50),
      r("balsamic", 10),
      r("sprouts", 5),
    ],
    groups: [breadGroup(110, "gfBun"), WELL_SALAD],
  },
  {
    slug: "salmon-stracciatella-sandwich",
    name: "Salmon Stracciatella Sandwich",
    category: "sandwiches",
    price: 48900,
    serving: "Personal",
    description:
      "Pan sin gluten tipo hamburguesa, queso crema, mezclum, guacamole, salmón ahumado, queso stracciatella y reducción balsámica, finalizado con aceite de trufa y brotes.",
    base: [
      r("creamCheese", 25),
      r("mixedGreens", 20),
      r("guacamole", 40),
      r("salmon", 80),
      r("stracciatella", 50),
      r("balsamic", 10),
      r("truffleOil", 3),
      r("sprouts", 5),
    ],
    groups: [breadGroup(110, "gfBun"), WELL_SALAD],
  },
  {
    slug: "turkey-sandwich",
    name: "Turkey Sandwich",
    category: "sandwiches",
    price: 44900,
    serving: "Personal",
    description:
      "Pan sin gluten a base de arroz y quinua, pechuga de pavo (La Rambla), mozzarella 100% búfala, queso crema, mezclum, tomates deshidratados y salsa de la casa a base de yogurt griego y mostaza dijon.",
    base: [r("turkey", 100), r("buffaloMozzarella", 50), r("creamCheese", 20), r("mixedGreens", 20), r("sundriedTomato", 15), r("houseSauce", 25)],
    groups: [breadGroup(110, "gfRiceQuinoaBread")],
  },
  {
    slug: "roast-beef-sandwich",
    name: "Roast Beef Sandwich",
    category: "sandwiches",
    price: 41897,
    serving: "Personal",
    description:
      "Pan sin gluten a base de arroz y quinua, roast beef (La Rambla) con un toque de bbq, mozzarella 100% búfala, cebolla naturalmente caramelizada, queso crema, mezclum y salsa de la casa a base de yogurt griego y mostaza dijon.",
    base: [
      r("roastBeef", 100),
      r("bbq", 10),
      r("buffaloMozzarella", 50),
      r("caramelizedOnion", 30),
      r("creamCheese", 20),
      r("mixedGreens", 20),
      r("houseSauce", 25),
    ],
    groups: [breadGroup(110, "gfRiceQuinoaBread")],
  },

  {
    slug: "citrus-salad",
    name: "Citrus Salad",
    category: "salads",
    price: 44900,
    serving: "Personal",
    description:
      "Mezclum, tomates perla, queso feta, nueces garrapiñadas, quinoa crocante, menta, semillas de girasol y vinagreta de yogurt griego sin lactosa y cilantro.",
    base: [
      r("mixedGreens", 80),
      r("cherryTomato", 60),
      r("feta", 40),
      r("candiedWalnuts", 15),
      r("crunchyQuinoa", 15),
      r("mint", 2),
      r("sunflowerSeeds", 10),
      r("cilantroDressing", 40),
    ],
    groups: [SALAD_PROTEIN, SALAD_CARB],
  },
  {
    slug: "tropical-salad",
    name: "Tropical Salad",
    category: "salads",
    price: 44900,
    serving: "Personal",
    description: "Mezclum, fresas, dátiles, garbanzos crocantes y vinagreta trufada de yogurt sin lactosa.",
    base: [r("mixedGreens", 80), r("strawberry", 70), r("dates", 25), r("chickpeasCrunchy", 25), r("truffleDressing", 40)],
    groups: [SALAD_PROTEIN, SALAD_CARB],
  },
  {
    slug: "arma-tu-plato",
    name: "Arma tu plato",
    category: "salads",
    price: 48900,
    serving: "Personal",
    description: "Arma el plato de tu preferencia. Ingredientes reales, combinados a tu gusto.",
    base: [r("mixedGreens", 50)],
    groups: PLATE_GROUPS,
  },

  {
    slug: "well-iced-cream",
    name: "Well Iced Cream",
    category: "sweet",
    price: 14500,
    serving: "Personal",
    description: "Helado sugar free y lactose free, hecho con leche de almendras. Aporta 7g de proteína. Personalízalo con tus toppings favoritos.",
    statedProtein: 7,
    base: [r("iceCream", 140)],
    groups: [ICE_CREAM_FLAVOR, ICE_CREAM_TOPPINGS],
  },
  {
    slug: "creamy-berries",
    name: "Creamy Berries",
    category: "sweet",
    price: 26000,
    serving: "Personal",
    description: "Fresas con yogurt griego sin lactosa y nutella sin azúcar. Puedes adicionarle proteína hidrolizada isolatada.",
    base: [r("strawberry", 150), r("greekYogurt", 120), r("nutellaSF", 20)],
    groups: [
      {
        id: "extra",
        label: "Suma proteína",
        hint: "Opcional",
        min: 0,
        max: 1,
        options: [{ id: "scoop", label: "Scoop Welldose", detail: "25 g de proteína", price: 14000, items: [r("welldose", 30)] }],
      },
    ],
  },
  {
    slug: "afogato",
    name: "Afogato",
    category: "sweet",
    price: 17900,
    serving: "Personal",
    description: "Helado con espresso.",
    base: [r("iceCream", 120), r("espresso", 30)],
    groups: [ICE_CREAM_FLAVOR],
  },
  {
    slug: "ny-cookie",
    name: "NY Cookie",
    category: "sweet",
    price: 14900,
    serving: "Personal",
    description: "Galleta gluten free en harina de almendras y avena, viene rellena, endulzada con alulosa.",
    base: [r("nyCookie", 100)],
    groups: [flavorOnly("sabor", ["Caramelo salado", "Chocolate blanco vegano y pistacho", "Chocolate"], 2)],
  },
  {
    slug: "caserola-cookie--iced-cream",
    name: "Caserola Cookie & Iced Cream",
    category: "sweet",
    price: 27900,
    serving: "Personal",
    description: "Galleta caliente gluten free con chocolate sin azúcar, endulzada con alulosa, con nuestro helado saludable.",
    base: [r("skilletCookie", 90), r("iceCream", 100)],
    groups: [flavorOnly("sabor", ["Vainilla", "Mix", "Cacao Hazelnut"])],
  },
  {
    slug: "keto-donut",
    name: "Keto Donut",
    category: "sweet",
    price: 13900,
    serving: "Personal",
    description: "Hecha con harina de almendras y coco, tiene colágeno hidrolizado, aporta 10g de proteína, con cobertura de chocolate sin azúcar.",
    statedProtein: 10,
    base: [r("ketoDonut", 75)],
    groups: [flavorOnly("sabor", ["Vainilla", "Doble chocolate"])],
  },
  {
    slug: "trufa-keto-2-unid",
    name: "Trufa Keto (2 unid)",
    category: "sweet",
    price: 8000,
    serving: "2 unidades",
    description: "Hecha con harina de almendra, pistachos y pecanas, endulzada con alulosa.",
    base: [r("ketoTruffle", 30)],
  },
];

const PRODUCT_INDEX = new Map(PRODUCTS.map((product) => [product.slug, product]));

export function getProduct(slug: string) {
  return PRODUCT_INDEX.get(slug);
}

export function productImage(slug: string) {
  return `/images/products/${slug}.jpg`;
}

export function categoryOf(product: Product) {
  return CATEGORIES.find((category) => category.id === product.category)!;
}

export function productsIn(category: CategoryId) {
  return PRODUCTS.filter((product) => product.category === category);
}
