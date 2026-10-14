export const ALLERGENS = {
  leche: { label: "Leche", detail: "Proteína de leche, aunque el producto sea sin lactosa" },
  huevo: { label: "Huevo", detail: "Huevo o albúmina de huevo" },
  mani: { label: "Maní", detail: "Maní y sus cremas" },
  "frutos-secos": { label: "Frutos secos", detail: "Almendra, nuez, pistacho, avellana, pecana o macadamia" },
  gluten: { label: "Gluten", detail: "Cereales con gluten como trigo o avena no certificada" },
  soya: { label: "Soya", detail: "Soya y derivados" },
  pescado: { label: "Pescado", detail: "Pescado y derivados" },
  sesamo: { label: "Sésamo", detail: "Ajonjolí o tahini" },
  mostaza: { label: "Mostaza", detail: "Mostaza y salsas con mostaza" },
  sulfitos: { label: "Sulfitos", detail: "Presentes en vinagres balsámicos y frutas deshidratadas" },
} as const;

export type AllergenId = keyof typeof ALLERGENS;

export const ALLERGEN_ORDER = Object.keys(ALLERGENS) as AllergenId[];

export function allergenLabel(id: AllergenId) {
  return ALLERGENS[id].label;
}
