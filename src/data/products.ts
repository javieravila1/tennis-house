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
  { id: "forros", label: "Forros", shortLabel: "Forros" },
];

export const PRODUCTS: Product[] = [
  // RAQUETAS (2)
  {
    id: "racket-pro-98",
    slug: "pro-tour-98-carbon",
    name: "Pro Tour 98 Carbon",
    category: "raquetas",
    price: 850000,
    shortDesc: "Precisión de torneo · 305 g sin encordar",
    description:
      "Marco de grafito de alto módulo en acabado grafito mate y verde cancha. Diseñada para jugadores intermedios y avanzados que priorizan control quirúrgico, estabilidad en el impacto y sensación clásica.",
    image: img("racket-pro.svg"),
    badge: "Destacado",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "grip",
        name: "Talla de grip",
        type: "pill",
        choices: [
          { id: "l2", label: 'L2 · 4 1/4"' },
          { id: "l3", label: 'L3 · 4 3/8"' },
        ],
      },
      {
        id: "encordado",
        name: "Servicio de encordado",
        type: "pill",
        choices: [
          { id: "sin", label: "Sin encordar", priceDelta: 0 },
          {
            id: "multifilamento",
            label: "Multifilamento Confort",
            priceDelta: 65000,
          },
          {
            id: "poliester",
            label: "Poliéster Control Pro",
            priceDelta: 85000,
          },
        ],
      },
    ],
    specs: [
      { label: "Cabeza", value: "98 in² (632 cm²)" },
      { label: "Peso", value: "305 g sin encordar" },
      { label: "Balance", value: "320 mm (HL)" },
      { label: "Patrón", value: "16 × 19" },
      { label: "Perfil", value: "21.5 mm constante" },
      { label: "Material", value: "Carbono HM trenzado" },
    ],
    tags: ["torneo", "control", "carbono", "raqueta", "pro"],
  },
  {
    id: "racket-clay-100",
    slug: "clay-edition-100-spin",
    name: "Clay Edition 100 Spin",
    category: "raquetas",
    price: 780000,
    shortDesc: "Efecto y maniobrabilidad · 290 g",
    description:
      "Edición en blanco marfil con acentos en arcilla terracota. Su perfil aerodinámico y patrón abierto facilitan la aceleración de la cabeza para generar topspin pesado y transiciones ágiles desde el fondo.",
    image: img("racket-spin.jpg"),
    badge: "Nuevo",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "grip",
        name: "Talla de grip",
        type: "pill",
        choices: [
          { id: "l2", label: 'L2 · 4 1/4"' },
          { id: "l3", label: 'L3 · 4 3/8"' },
        ],
      },
      {
        id: "encordado",
        name: "Servicio de encordado",
        type: "pill",
        choices: [
          { id: "sin", label: "Sin encordar", priceDelta: 0 },
          {
            id: "multifilamento",
            label: "Multifilamento Confort",
            priceDelta: 65000,
          },
          { id: "poliester", label: "Poliéster Spin", priceDelta: 85000 },
        ],
      },
    ],
    specs: [
      { label: "Cabeza", value: "100 in² (645 cm²)" },
      { label: "Peso", value: "290 g sin encordar" },
      { label: "Balance", value: "325 mm" },
      { label: "Patrón", value: "16 × 19 abierto" },
      { label: "Perfil", value: "23 / 25 / 22 mm" },
      { label: "Nivel", value: "Intermedio – Avanzado" },
    ],
    tags: ["spin", "arcilla", "efecto", "raqueta", "ligera"],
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

  // PROTECTORES (2)
  {
    id: "protector-tape-5m",
    slug: "cinta-protectora-marco-5m",
    name: "Cinta Protectora de Marco 5m",
    category: "protectores",
    price: 42000,
    shortDesc: "Rollo para ~12 raquetas · Sin residuo",
    description:
      "Protege el bumper superior de tu raqueta contra raspones en arcilla y cancha dura. Polímero flexible ultra-ligero que no altera el balance de la cabeza y se retira sin dejar pegamento.",
    image: img("protector-tape.svg"),
    inStock: true,
    optionGroups: [
      {
        id: "acabado",
        name: "Acabado",
        type: "pill",
        choices: [
          { id: "negro", label: "Negro Mate" },
          { id: "transparente", label: "Transparente" },
        ],
      },
    ],
    specs: [
      { label: "Longitud", value: "5 metros" },
      { label: "Ancho", value: "25 mm" },
      { label: "Rendimiento", value: "10 a 12 raquetas" },
      { label: "Adhesivo", value: "Limpio, sin residuos" },
    ],
    tags: ["protector", "cinta", "marco", "bumper", "raqueta"],
  },
  {
    id: "protector-strips-3",
    slug: "tiras-protectoras-precortadas-x3",
    name: "Tiras Protectoras Pre-Cortadas (x3)",
    category: "protectores",
    price: 28000,
    shortDesc: "Aplicación rápida · 3 tiras listas",
    description:
      "Formato práctico para llevar siempre en tu raquetero. Cada tira viene medida para cubrir el arco superior de aros de 98 a 105 in², con acabado mate discreto.",
    image: img("protector-tape.svg"),
    inStock: true,
    optionGroups: [
      {
        id: "acabado",
        name: "Color",
        type: "swatch",
        choices: [
          { id: "negro", label: "Negro Mate", hex: "#1E201F" },
          { id: "blanco", label: "Blanco Tiza", hex: "#F3F2EE" },
        ],
      },
    ],
    specs: [
      { label: "Presentación", value: "3 tiras pre-cortadas" },
      { label: "Largo por tira", value: "42 cm" },
      { label: "Ancho", value: "24 mm" },
      { label: "Compatibilidad", value: "Aros 98 – 105 in²" },
    ],
    tags: ["protector", "tiras", "precortadas", "marco"],
  },

  // PELOTAS (2)
  {
    id: "balls-can-championship",
    slug: "tubo-pelotas-championship-x3",
    name: "Tubo Pelotas Championship (x3)",
    category: "pelotas",
    price: 32000,
    shortDesc: "Presurizadas · Fieltro de lana natural",
    description:
      "Rebote consistente y trayectoria estable desde el primer set. Núcleo de caucho de alta retención de presión cubierto con fieltro tejido de alta visibilidad para todo tipo de partidos.",
    image: img("balls-can.svg"),
    badge: "Más vendido",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "superficie",
        name: "Superficie",
        type: "pill",
        choices: [
          { id: "all-court", label: "All Court" },
          { id: "clay", label: "Clay / Arcilla" },
        ],
      },
    ],
    specs: [
      { label: "Presentación", value: "Tubo presurizado x3" },
      { label: "Fieltro", value: "Lana tejida de alta densidad" },
      { label: "Aprobación", value: "Estándar de torneo" },
      { label: "Visibilidad", value: "Amarillo óptico" },
    ],
    tags: ["pelotas", "tubo", "championship", "all court", "clay"],
  },
  {
    id: "balls-pack-4",
    slug: "pack-torneo-4-tubos-12-pelotas",
    name: "Pack Torneo 4 Tubos (12 Pelotas)",
    category: "pelotas",
    price: 115000,
    compareAtPrice: 128000,
    shortDesc: "Ideal para clases, clubes y dobles",
    description:
      "Cuatro tubos presurizados con el mismo rendimiento de competición a un precio preferencial. Pensado para sesiones de entrenamiento, torneos de fin de semana o jugadores frecuentes.",
    image: img("balls-can.svg"),
    badge: "Ahorro",
    inStock: true,
    optionGroups: [
      {
        id: "superficie",
        name: "Superficie",
        type: "pill",
        choices: [
          { id: "all-court", label: "All Court" },
          { id: "clay", label: "Clay / Arcilla" },
        ],
      },
    ],
    specs: [
      { label: "Presentación", value: "4 tubos (12 pelotas)" },
      { label: "Fieltro", value: "Alta durabilidad" },
      { label: "Ahorro", value: "$13.000 vs compra individual" },
      { label: "Uso", value: "Entrenamiento & Partido" },
    ],
    tags: ["pelotas", "pack", "torneo", "doce", "ahorro"],
  },

  // MUÑEQUERAS (2)
  {
    id: "wristbands-double",
    slug: "munequeras-dobles-algodon-club",
    name: "Muñequeras Dobles Algodón Club (Par)",
    category: "munequeras",
    price: 45000,
    shortDesc: "Algodón orgánico acanalado · 12 cm",
    description:
      "Tejido de rizo denso de inspiración club clásico con franja sutil tejida en contraste. Absorben el sudor con suavidad y mantienen su elasticidad lavado tras lavado.",
    image: img("wristbands.svg"),
    badge: "Nuevo",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "color",
        name: "Color",
        type: "swatch",
        choices: [
          { id: "blanco-verde", label: "Blanco / Verde", hex: "#F3F2EE" },
          { id: "verde", label: "Verde Cancha", hex: "#143B29" },
          { id: "arcilla", label: "Arcilla", hex: "#C85A32" },
          { id: "negro", label: "Negro Carbón", hex: "#1E201F" },
        ],
      },
    ],
    specs: [
      { label: "Presentación", value: "Par (2 muñequeras)" },
      { label: "Largo", value: "12 cm (formato doble)" },
      { label: "Composición", value: "82% algodón orgánico, 18% elastano" },
      { label: "Cuidado", value: "Lavable en frío" },
    ],
    tags: ["munequeras", "algodon", "dobles", "sudor", "club"],
  },
  {
    id: "wristbands-classic",
    slug: "munequeras-clasicas-cortas",
    name: "Muñequeras Clásicas Cortas (Par)",
    category: "munequeras",
    price: 35000,
    shortDesc: "Perfil compacto y ligero · 7.5 cm",
    description:
      "Versión estilizada para quienes prefieren ligereza en la muñeca sin renunciar a una secada rápida entre puntos. Ajuste cómodo y costuras suaves.",
    image: img("wristbands.svg"),
    inStock: true,
    optionGroups: [
      {
        id: "color",
        name: "Color",
        type: "swatch",
        choices: [
          { id: "blanco-verde", label: "Blanco / Verde", hex: "#F3F2EE" },
          { id: "verde", label: "Verde Cancha", hex: "#143B29" },
          { id: "negro", label: "Negro Carbón", hex: "#1E201F" },
        ],
      },
    ],
    specs: [
      { label: "Presentación", value: "Par (2 muñequeras)" },
      { label: "Largo", value: "7.5 cm (formato corto)" },
      { label: "Composición", value: "Algodón peinado & spandex" },
      { label: "Talla", value: "Única unisex" },
    ],
    tags: ["munequeras", "cortas", "clasicas", "ligeras"],
  },

  // FORROS (2)
  {
    id: "cover-single-thermal",
    slug: "forro-individual-termico-minimal",
    name: "Forro Individual Térmico Minimal",
    category: "forros",
    price: 120000,
    shortDesc: "Lona estructurada · Interior térmico",
    description:
      "Funda para una raqueta confeccionada en lona gruesa tono marfil con ribete verde cancha. Su forro interior acolchado y térmico protege las cuerdas de cambios de temperatura y golpes diarios.",
    image: img("racket-cover.svg"),
    badge: "Destacado",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "color",
        name: "Color",
        type: "swatch",
        choices: [
          { id: "marfil-verde", label: "Marfil / Verde", hex: "#EDE8DF" },
          { id: "verde", label: "Verde Cancha", hex: "#143B29" },
        ],
      },
    ],
    specs: [
      { label: "Capacidad", value: "1 raqueta (hasta 105 in²)" },
      { label: "Interior", value: "Acolchado térmico protector" },
      { label: "Exterior", value: "Lona repelente al agua" },
      { label: "Correa", value: "Bandolera desmontable" },
    ],
    tags: ["forro", "funda", "termico", "individual", "raqueta"],
  },
  {
    id: "cover-bag-6",
    slug: "forro-raquetero-club-6",
    name: "Forro Raquetero Club (6 Raquetas)",
    category: "forros",
    price: 340000,
    shortDesc: "Dos compartimentos + bolsillo calzado",
    description:
      "Bolso raquetero de estética club atemporal en verde bosque y arena. Incluye compartimento térmico para raquetas, bolsillo ventilado independiente para zapatillas y espacio para grips y pelotas.",
    image: img("racket-bag.svg"),
    badge: "Destacado",
    inStock: true,
    featured: true,
    optionGroups: [
      {
        id: "color",
        name: "Color",
        type: "swatch",
        choices: [
          { id: "verde-arena", label: "Verde / Arena", hex: "#143B29" },
          { id: "negro-arena", label: "Carbón / Arena", hex: "#232624" },
        ],
      },
    ],
    specs: [
      { label: "Capacidad", value: "Hasta 6 raquetas" },
      { label: "Compartimentos", value: "2 principales (1 térmico)" },
      { label: "Extra", value: "Bolsillo ventilado calzado" },
      { label: "Dimensiones", value: "75 × 28 × 32 cm" },
    ],
    tags: ["forro", "raquetero", "bolso", "club", "6 raquetas"],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getCategoryLabel(categoryId: string): string {
  return CATEGORIES.find((c) => c.id === categoryId)?.label ?? categoryId;
}
