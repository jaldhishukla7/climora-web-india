/** Climora ClinoX metal urban furniture. Edit categories and text here. */

export interface ClinoxCategory {
  id: string
  name: string
  image: string
  imageAlt: string
  summary: string
  materials: string
}

export interface ClinoxMaterial {
  material: string
  maintenance: string
  bestFor: string
}

export const CLINOX_HERO_IMAGE = "/images/clinox/clinox-urban-furniture.webp"

export const clinox = {
  name: "Climora ClinoX",
  intro:
    "Metal urban furniture for parks, campuses, factories and streets. Made to your drawings and sizes.",
  introPoints: [
    "Benches, planters, dustbins and bollards",
    "Shelters, car sheds, pergolas and street lights",
    "Mild steel, SS 304 / 316, aluminium and WPC / NFC",
  ],

  categories: [
    {
      id: "outdoor-benches",
      name: "Outdoor and park benches",
      image: "/images/clinox/clinox-benches.webp",
      imageAlt: "Steel and wood-slat park benches along a walkway",
      summary: "Backrest, backless, round, wall-mounted and modular benches.",
      materials: "Aluminium, MS, SS 304 / 316, cast iron, WPC and NFC wood",
    },
    {
      id: "architectural-planters",
      name: "Planter boxes",
      image: "/images/clinox/clinox-planters-bins.webp",
      imageAlt: "Metal planter boxes with plants on a plaza",
      summary: "Square, long, trough and custom planters with drainage.",
      materials: "Powder-coated MS, SS 304 / 316, aluminium, metal and wood",
    },
    {
      id: "litter-recycling-bins",
      name: "Dustbins and recycling bins",
      image: "/images/clinox/clinox-dustbins.webp",
      imageAlt: "Stainless steel and perforated outdoor dustbins",
      summary: "Dry / wet segregation bins with lockable doors and inner liners.",
      materials: "SS 304 / 316, perforated galvanised steel, MS with WPC slats",
    },
    {
      id: "ss-bollards",
      name: "SS bollards",
      image: "/images/clinox/clinox-bollards-lights.webp",
      imageAlt: "Stainless steel bollards along a footpath",
      summary: "Fixed, removable and reflective bollards for vehicle control.",
      materials: "SS 304 and SS 316, brushed or mirror finish",
    },
    {
      id: "bus-shelters",
      name: "Bus stop shelters",
      image: "/images/clinox/clinox-shelters.webp",
      imageAlt: "Steel and aluminium bus stop shelter",
      summary: "Modular shelters with roof and seating. Built for wind, rain and sun.",
      materials: "MS, SS 304, powder-coated aluminium, toughened glass / ACP",
    },
    {
      id: "car-parking-sheds",
      name: "Car parking sheds",
      image: "/images/clinox/clinox-car-sheds.webp",
      imageAlt: "Cantilever steel car parking sheds",
      summary: "Cantilever and multi-bay sheds that shade cars from sun and rain.",
      materials: "Galvanised / epoxy-coated MS columns; tensile, polycarbonate or metal roof",
    },
    {
      id: "pergolas-gazebos",
      name: "Pergolas and gazebos",
      image: "/images/clinox/clinox-pergola-canteen.webp",
      imageAlt: "Aluminium louvred pergola in a courtyard",
      summary: "Shade structures for terraces, pool decks and courtyards.",
      materials: "Powder-coated aluminium, MS / SS, timber or WPC louvres",
    },
    {
      id: "canteen-tables",
      name: "Canteen tables",
      image: "/images/clinox/clinox-canteen-tables.webp",
      imageAlt: "Metal-frame canteen tables with benches",
      summary: "4, 6 and 8-seater tables for factory and office canteens.",
      materials: "Powder-coated MS / SS 304 frame; SS, laminate or WPC top",
    },
    {
      id: "metal-wood-hybrid",
      name: "Metal and wood furniture",
      image: "/images/clinox/clinox-metal-wood.webp",
      imageAlt: "Metal and wood-slat benches and planters",
      summary: "Swings, loungers, tables and seating in metal with wood slats.",
      materials: "MS, SS or aluminium frame with teak, acacia or WPC / NFC",
    },
    {
      id: "street-lights",
      name: "Street light poles",
      image: "/images/clinox/clinox-street-lights.webp",
      imageAlt: "Aluminium LED street light poles on a promenade",
      summary: "LED and solar street light poles with sealed housings.",
      materials: "Die-cast aluminium housing, hot-dip galvanised steel pole",
    },
  ] satisfies ClinoxCategory[],

  materials: [
    {
      material: "Stainless steel (SS 304 / 316)",
      maintenance: "Very low",
      bestFor: "Coastal areas, bollards, bins",
    },
    {
      material: "Powder-coated aluminium",
      maintenance: "Minimal",
      bestFor: "Benches, pergolas, light housings",
    },
    {
      material: "Galvanised and coated mild steel",
      maintenance: "Low",
      bestFor: "Parks, shelters, car sheds, canteen tables",
    },
    {
      material: "WPC and NFC composite slats",
      maintenance: "No oiling needed",
      bestFor: "Bench slats, planters, cladding",
    },
  ] satisfies ClinoxMaterial[],

  finishes: [
    "50+ RAL powder-coat colours",
    "Matte, metallic and textured finishes",
    "Anti-graffiti coating option",
    "Custom sizes, curves and laser-cut logos",
  ],

  climate: [
    { title: "Strong sun and UV", text: "UV-stabilised slats and powder coats resist fading." },
    { title: "Monsoon rain", text: "Galvanised base metal and dual-coat powder finish resist rust." },
    { title: "High humidity", text: "Termite-resistant WPC / NFC slats handle damp without warping." },
    { title: "Coastal salt air", text: "SS 316 and marine-grade aluminium for sea-side sites." },
  ],

  faqs: [
    {
      q: "Can you make furniture to our drawings?",
      a: "Yes. We make benches, planters, bins, shelters and tables to your sizes, mounting details and RAL colour.",
    },
    {
      q: "Which material is best near the sea?",
      a: "Use SS 316 or marine-grade aluminium with WPC or NFC slats. These resist salt air and rust.",
    },
    {
      q: "Do you supply bulk orders?",
      a: "Yes. We supply townships, factories, campuses and municipal projects. Delivery and installation support across India.",
    },
    {
      q: "How do I get a quotation?",
      a: "Send us the items, rough quantities, material choice and site city. Every item is priced on request.",
    },
  ],

  delivery: "Delivery and installation support across India",
}
