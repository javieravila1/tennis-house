import type { Category, Product } from "../types/store";

const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;

export const CATEGORIES: Category[] = [
  { id: "todos", label: "Todos", shortLabel: "Todos" },
  { id: "raquetas", label: "Raquetas", shortLabel: "Raquetas" },
  { id: "grips", label: "Grips", shortLabel: "Grips" },
  { id: "pelotas", label: "Pelotas", shortLabel: "Pelotas" },
  {
    id: "antivibradores",
    label: "Antivibradores",
    shortLabel: "Antivibradores",
  },
  { id: "protectores", label: "Protectores", shortLabel: "Protectores" },
  { id: "munequeras", label: "Muñequeras", shortLabel: "Muñequeras" },
  { id: "forros", label: "Bolsos & Forros", shortLabel: "Bolsos" },
];

export const PRODUCTS: Product[] = [
  // RAQUETAS (1 - Dato real)
  {
    id: "raqueta-salywee",
    slug: "raqueta-salywee",
    name: "Raqueta Salywee Verde",
    category: "raquetas",
    price: 200000,
    shortDesc: "102 in² · 285 g · Encordada lista para jugar",
    description:
      "Raqueta de tenis Salywee en acabado verde bosque metálico con grip blanco. Aro de 102 in² y peso ligero de 285 g para excelente maniobrabilidad y control. Viene encordada y con antivibrador instalado, lista para salir directo a la cancha.",
    image: img("raqueta-salywee-1.jpg"),
    imageFit: "cover",
    gallery: [img("raqueta-salywee-2.jpg"), img("raqueta-salywee-3.jpg")],
    badge: "Disponible",
    inStock: true,
    featured: true,
    optionGroups: [],
    specs: [
      { label: "Marca", value: "SALYWEE" },
      { label: "Aro / Cabeza", value: "102 in² (658 cm²)" },
      { label: "Peso", value: "285 ± 5 g (9.2 oz)" },
      { label: "Balance", value: "32.5 cm (6 pts HL)" },
      { label: "Patrón & Tensión", value: "16 × 19 · 50–60 lbs" },
      { label: "Incluye", value: "Encordado + Antivibrador" },
    ],
    tags: ["raqueta", "salywee", "verde", "encordada", "tenis", "285g", "102"],
  },

  // GRIPS (3 - Datos reales)
  {
    id: "grip-wilson",
    slug: "grip-wilson",
    name: "Grip Wilson",
    category: "grips",
    price: 12000,
    shortDesc: "Overgrip Wilson Pro · Blanco o Negro",
    description:
      "Overgrip Wilson de tacto suave y excelente adherencia para mantener el control firme en cada golpe. Disponible en blanco y negro.",
    image: img("grip-wilson.jpg"),
    imageFit: "cover",
    badge: "Más vendido",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "color",
        name: "Color",
        type: "swatch",
        choices: [
          {
            id: "blanco",
            label: "Blanco",
            hex: "#F6F6F4",
            image: img("grip-wilson-blanco.png"),
            imageFit: "contain",
          },
          {
            id: "negro",
            label: "Negro",
            hex: "#1A1B1A",
            image: img("grip-wilson-negro.jpg"),
            imageFit: "contain",
          },
        ],
      },
    ],
    specs: [
      { label: "Marca", value: "Wilson" },
      { label: "Presentación", value: "Unidad (overgrip)" },
      { label: "Colores", value: "Blanco / Negro" },
      { label: "Tacto", value: "Adherente y cómodo" },
    ],
    tags: ["grip", "overgrip", "wilson", "blanco", "negro"],
  },
  {
    id: "grip-head",
    slug: "grip-head",
    name: "Grip Head",
    category: "grips",
    price: 12000,
    shortDesc: "Overgrip Head · Color Blanco",
    description:
      "Overgrip HEAD en color blanco con equilibrio ideal entre absorción y agarre. Pensado para sesiones largas y partidos exigentes.",
    image: img("grip-head.png"),
    imageFit: "contain",
    badge: "Destacado",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "color",
        name: "Color",
        type: "swatch",
        choices: [{ id: "blanco", label: "Blanco", hex: "#F6F6F4" }],
      },
    ],
    specs: [
      { label: "Marca", value: "HEAD" },
      { label: "Presentación", value: "Unidad (overgrip)" },
      { label: "Color", value: "Blanco" },
      { label: "Tacto", value: "Firme y absorbente" },
    ],
    tags: ["grip", "overgrip", "head", "blanco"],
  },
  {
    id: "grip-convencional",
    slug: "grip-convencional",
    name: "Grip Convencional",
    category: "grips",
    price: 9000,
    shortDesc: "Overgrip económico · 7 colores disponibles",
    description:
      "Overgrip práctico y cómodo para uso diario en entrenamiento y partido. Elige entre 7 colores para combinar con tu raqueta.",
    image: img("grip-convencional.jpg"),
    imageFit: "contain",
    badge: "7 colores",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "color",
        name: "Color",
        type: "swatch",
        choices: [
          { id: "verde", label: "Verde", hex: "#1DB954" },
          { id: "naranja", label: "Naranja", hex: "#FF8547" },
          { id: "azul", label: "Azul", hex: "#1F5DE1" },
          { id: "blanco", label: "Blanco", hex: "#F6F6F4" },
          { id: "negro", label: "Negro", hex: "#1A1B1A" },
          { id: "morado", label: "Morado", hex: "#7C3AED" },
          { id: "rosado", label: "Rosado", hex: "#FF66B3" },
        ],
      },
    ],
    specs: [
      { label: "Presentación", value: "Unidad (overgrip)" },
      { label: "Colores", value: "7 tonos disponibles" },
      { label: "Uso", value: "Entrenamiento y partido" },
      { label: "Tacto", value: "Suave y adherente" },
    ],
    tags: [
      "grip",
      "overgrip",
      "convencional",
      "verde",
      "naranja",
      "azul",
      "blanco",
      "negro",
      "morado",
      "rosado",
    ],
  },

  // ANTIVIBRADORES (4 - Datos reales, todos en $9.000)
  {
    id: "dampener-head",
    slug: "antivibrador-head",
    name: "Antivibrador Head",
    category: "antivibradores",
    price: 9000,
    shortDesc: "Antivibrador HEAD · 6 referencias disponibles",
    description:
      "Antivibradores HEAD de silicona de alta absorción para reducir las vibraciones y lograr un sonido seco y limpio. Elige entre las 6 referencias y colores disponibles, incluyendo la edición tipo pelota HEAD.",
    image: img("dampener-head.png"),
    imageFit: "contain",
    badge: "6 colores",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "color",
        name: "Referencia / Color",
        type: "swatch",
        choices: [
          {
            id: "rosado",
            label: "Rosado / Blanco",
            hex: "#FF3B9A",
            image: img("dampener-head-rosado.png"),
            imageFit: "contain",
          },
          {
            id: "amarillo",
            label: "Amarillo Neón / Negro",
            hex: "#D8E822",
            image: img("dampener-head-amarillo.png"),
            imageFit: "contain",
          },
          {
            id: "azul",
            label: "Azul / Blanco",
            hex: "#1261C9",
            image: img("dampener-head-azul.png"),
            imageFit: "contain",
          },
          {
            id: "negro",
            label: "Negro / Rojo",
            hex: "#1A1B1A",
            image: img("dampener-head-negro.png"),
            imageFit: "contain",
          },
          {
            id: "blanco",
            label: "Blanco / Negro",
            hex: "#F5F5F3",
            image: img("dampener-head-blanco.png"),
            imageFit: "contain",
          },
          {
            id: "pelota",
            label: "Pelota HEAD",
            hex: "#DFEE26",
            image: img("dampener-head-pelota.png"),
            imageFit: "contain",
          },
        ],
      },
    ],
    specs: [
      { label: "Marca", value: "HEAD" },
      { label: "Presentación", value: "Unidad" },
      { label: "Referencias", value: "6 estilos disponibles" },
      { label: "Material", value: "Silicona de alta absorción" },
    ],
    tags: [
      "antivibrador",
      "head",
      "djokovic",
      "pelota",
      "rosado",
      "amarillo",
      "azul",
      "negro",
      "blanco",
    ],
  },
  {
    id: "dampener-wilson",
    slug: "antivibrador-wilson",
    name: "Antivibrador Wilson",
    category: "antivibradores",
    price: 9000,
    shortDesc: "Logo W clásico · Negro o Rojo",
    description:
      "Antivibrador Wilson Pro Feel con el icónico logo W en relieve. Ajuste firme entre las cuerdas centrales para un impacto cómodo y silencioso.",
    image: img("dampener-wilson.jpg"),
    imageFit: "contain",
    badge: "Más vendido",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "color",
        name: "Color",
        type: "swatch",
        choices: [
          {
            id: "negro",
            label: "Negro / Blanco",
            hex: "#1A1B1A",
            image: img("dampener-wilson-negro.png"),
            imageFit: "contain",
          },
          {
            id: "rojo",
            label: "Rojo / Blanco",
            hex: "#E31E24",
            image: img("dampener-wilson-rojo.png"),
            imageFit: "contain",
          },
        ],
      },
    ],
    specs: [
      { label: "Marca", value: "Wilson" },
      { label: "Presentación", value: "Unidad" },
      { label: "Colores", value: "Negro / Rojo" },
      { label: "Forma", value: "Logo W clásico" },
    ],
    tags: ["antivibrador", "wilson", "w", "negro", "rojo"],
  },
  {
    id: "dampener-babolat",
    slug: "antivibrador-babolat",
    name: "Antivibrador Babolat",
    category: "antivibradores",
    price: 9000,
    shortDesc: "Anillo Babolat Custom · Rojo, Azul o Amarillo",
    description:
      "Antivibrador tipo anillo Babolat diseñado para absorber vibraciones sin restar sensibilidad en la cuerda. Disponible en rojo, azul y amarillo.",
    image: img("dampener-babolat.jpg"),
    imageFit: "contain",
    badge: "Destacado",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "color",
        name: "Color",
        type: "swatch",
        choices: [
          {
            id: "rojo",
            label: "Rojo",
            hex: "#C61C22",
            image: img("dampener-babolat-rojo.png"),
            imageFit: "contain",
          },
          {
            id: "azul",
            label: "Azul",
            hex: "#124698",
            image: img("dampener-babolat-azul.png"),
            imageFit: "contain",
          },
          {
            id: "amarillo",
            label: "Amarillo",
            hex: "#D8B316",
            image: img("dampener-babolat-amarillo.png"),
            imageFit: "contain",
          },
        ],
      },
    ],
    specs: [
      { label: "Marca", value: "Babolat" },
      { label: "Presentación", value: "Unidad" },
      { label: "Colores", value: "Rojo / Azul / Amarillo" },
      { label: "Diseño", value: "Anillo de absorción" },
    ],
    tags: ["antivibrador", "babolat", "anillo", "rojo", "azul", "amarillo"],
  },
  {
    id: "dampener-normales",
    slug: "antivibradores-normales",
    name: "Antivibrador Normal (Diseños)",
    category: "antivibradores",
    price: 9000,
    shortDesc: "Diseños divertidos · Emojis, flores, animales y más",
    description:
      "Gran variedad de antivibradores en silicona suave con figuras y colores llamativos. Selecciona el estilo que buscas y si deseas una figura exacta, indícala en las notas o por WhatsApp.",
    image: img("dampener-normales.jpg"),
    imageFit: "cover",
    badge: "Varios diseños",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "diseno",
        name: "Diseño",
        type: "pill",
        choices: [
          { id: "emojis", label: "Emojis & Caritas" },
          { id: "flores", label: "Flores & Soles" },
          { id: "animales", label: "Animales" },
          { id: "clasicos", label: "Yin-Yang & Clásicos" },
          { id: "deportes", label: "Deportes & Personajes" },
          { id: "whatsapp", label: "Elegir diseño en WhatsApp" },
        ],
      },
    ],
    specs: [
      { label: "Presentación", value: "Unidad" },
      { label: "Estilos", value: "+20 figuras disponibles" },
      { label: "Material", value: "Silicona suave" },
      { label: "Compatibilidad", value: "Todas las raquetas" },
    ],
    tags: [
      "antivibrador",
      "normal",
      "disenos",
      "emojis",
      "flores",
      "animales",
      "caritas",
    ],
  },

  // PROTECTORES (1 - Dato real)
  {
    id: "protector-cinta",
    slug: "cinta-protectora-raqueta",
    name: "Cinta Protectora de Raqueta",
    category: "protectores",
    price: 12000,
    shortDesc: "Protector de marco negro con diseño gráfico",
    description:
      "Cinta protectora para el marco superior de la raqueta que previene raspones en arcilla y cancha dura sin alterar el balance. Acabado negro mate con diseño gráfico blanco y adhesivo firme de retiro limpio.",
    image: img("protector-cinta.jpg"),
    imageFit: "contain",
    badge: "Disponible",
    inStock: true,
    featured: true,
    optionGroups: [],
    specs: [
      { label: "Uso", value: "Protección de marco / bumper" },
      { label: "Acabado", value: "Negro mate con diseño blanco" },
      { label: "Adhesivo", value: "Firme, sin residuos" },
      { label: "Compatibilidad", value: "Todas las raquetas" },
    ],
    tags: ["protector", "cinta", "marco", "raqueta", "negro", "head guard"],
  },

  // PELOTAS (1 - Dato real)
  {
    id: "pelotas-penn-championship",
    slug: "pelotas-penn-championship-x3",
    name: "Pelotas Penn Championship (Tubo x3)",
    category: "pelotas",
    price: 32000,
    shortDesc: "Tubo presurizado x3 · Fieltro de alta durabilidad",
    description:
      "Pelotas de tenis Penn Championship presurizadas (tubo x3). Rebote consistente, gran visibilidad y durabilidad confiable para entrenamiento y partidos.",
    image: img("pelotas-penn-championship.jpg"),
    imageFit: "contain",
    badge: "Más vendido",
    inStock: true,
    featured: true,
    optionGroups: [],
    specs: [
      { label: "Marca", value: "Penn" },
      { label: "Referencia", value: "Championship" },
      { label: "Presentación", value: "Tubo presurizado x3" },
      { label: "Color", value: "Amarillo óptico" },
    ],
    tags: ["pelotas", "bolas", "penn", "championship", "tubo", "tenis"],
  },

  // MUÑEQUERAS (1 - Dato real)
  {
    id: "munequeras-head",
    slug: "munequeras-head-negras",
    name: "Muñequeras Head Negras (Par)",
    category: "munequeras",
    price: 22000,
    shortDesc: "Par de muñequeras HEAD · Negro con logo bordado",
    description:
      "Par de muñequeras HEAD en tejido de rizo negro de alta absorción con logo bordado en blanco. Comodidad y sujeción firme para mantener las manos secas en todo el partido.",
    image: img("munequeras-head.jpg"),
    imageFit: "contain",
    badge: "Disponible",
    inStock: true,
    featured: true,
    optionGroups: [],
    specs: [
      { label: "Marca", value: "HEAD" },
      { label: "Presentación", value: "Par (2 muñequeras)" },
      { label: "Color", value: "Negro / Logo blanco" },
      { label: "Material", value: "Tejido rizo absorbente" },
    ],
    tags: ["munequeras", "head", "negro", "algodon", "sudor", "par"],
  },

  // FORROS (1 - Dato real)
  {
    id: "forro-salywee",
    slug: "bolso-forro-raqueta-salywee",
    name: "Bolso de Raqueta Salywee",
    category: "forros",
    price: 28000,
    shortDesc: "Forro individual negro con cierre y correa ajustable",
    description:
      "Forro individual SALYWEE en color negro con logo blanco. Cuenta con cierre completo, protección acolchada contra golpes y rayones, y correa ajustable tipo bandolera para llevar tu raqueta cómodamente.",
    image: img("forro-salywee.jpg"),
    imageFit: "contain",
    badge: "Disponible",
    inStock: true,
    featured: true,
    optionGroups: [],
    specs: [
      { label: "Marca", value: "SALYWEE" },
      { label: "Capacidad", value: "1 raqueta" },
      { label: "Color", value: "Negro / Logo blanco" },
      { label: "Correa", value: "Bandolera ajustable" },
    ],
    tags: ["forro", "bolso", "funda", "raqueta", "salywee", "negro"],
  },
  {
    id: "morral-head-tour-team",
    slug: "morral-head-tour-team-backpack",
    name: "Bolso Morral HEAD Tour Team",
    category: "forros",
    price: 227000,
    shortDesc: "Compartimento para raqueta + accesorios · 33.5 × 51 × 25 cm",
    description:
      "Morral deportivo HEAD Tour Team Backpack diseñado para llevar tu raqueta en su compartimento acolchado trasero junto con ropa, pelotas, toalla y botella lateral en malla. Construcción resistente y ergonómica.",
    image: img("morral-head-1.jpg"),
    imageFit: "contain",
    gallery: [img("morral-head-2.jpg"), img("morral-head-3.jpg")],
    badge: "Nuevo",
    inStock: true,
    featured: true,
    optionGroups: [],
    specs: [
      { label: "Marca", value: "HEAD" },
      { label: "Medidas", value: "33.5 × 51 × 25 cm" },
      { label: "Material", value: "80% Poliéster / 20% PU" },
      { label: "Bolsillos", value: "Raqueta + principal + malla lateral" },
    ],
    tags: [
      "bolso",
      "morral",
      "mochila",
      "forro",
      "head",
      "tour team",
      "backpack",
      "raquetero",
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getCategoryLabel(categoryId: string): string {
  return CATEGORIES.find((c) => c.id === categoryId)?.label ?? categoryId;
}

export function getCategoryShortLabel(categoryId: string): string {
  return CATEGORIES.find((c) => c.id === categoryId)?.shortLabel ?? categoryId;
}
