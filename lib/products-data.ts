import { formatAirflow, type AirflowSource } from "@/lib/airflow"

/**
 * Product list. To add or edit a product, change this file only.
 * Airflow values are stored in the unit the source data uses; the website
 * shows m³/h first with CFM in brackets.
 */

export type ProductCategory = "hvac" | "biogas"

export interface ProductSpec {
  label: string
  /** Plain text value. Leave out when `airflow` is given. */
  value?: string
  airflow?: AirflowSource
}

export interface Product {
  slug: string
  name: string
  /** Short name for menus and buttons. */
  shortName: string
  category: ProductCategory
  /** One line for cards. */
  summary: string
  /** "What is it?" text, 2–3 short lines. */
  whatIsIt: string
  image: string
  imageAlt: string
  features: string[]
  specs: ProductSpec[]
  uses: string[]
}

export const categoryLabels: Record<ProductCategory, string> = {
  hvac: "HVAC",
  biogas: "Biogas",
}

export function specValue(spec: ProductSpec): string {
  return spec.airflow ? formatAirflow(spec.airflow) : spec.value ?? ""
}

export const products: Product[] = [
  {
    slug: "air-handling-units",
    name: "Air Handling Units",
    shortName: "Air Handling Unit",
    category: "hvac",
    summary: "Clean, cooled and filtered air for factories and buildings.",
    whatIsIt:
      "An air handling unit (AHU) moves, filters, cools or heats air for a building. It controls temperature, humidity and air quality. Our AHUs use double-skin insulated panels to cut energy loss.",
    image: "/images/products/ahu.webp",
    imageAlt: "Air handling unit with ducting on a factory roof",
    features: [
      "Double-skin insulated panels with thermal break",
      "EC fan motors for lower power use",
      "Pre-filter, bag and HEPA filter options",
      "Heating and cooling coils built in",
      "Ready to connect with BMS / SCADA",
      "Modular design for easy site assembly",
    ],
    specs: [
      { label: "Airflow capacity", airflow: { cfm: [500, 200000] } },
      { label: "Static pressure", value: "Up to 150 mmWC" },
      { label: "Casing material", value: "Galvanised steel / stainless steel" },
      { label: "Panel insulation", value: "50 mm PUF / mineral wool" },
      { label: "Filter options", value: "Pre-filter, bag and HEPA stages" },
      { label: "Drive type", value: "Direct / belt drive" },
      { label: "Power supply", value: "415 V, 3-phase, 50 Hz (other options on request)" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Pharma and biotech clean rooms",
      "Hospitals",
      "Data centres and server rooms",
      "Food and beverage plants",
      "Textile and garment units",
      "Offices and malls",
    ],
  },
  {
    slug: "air-washer-units",
    name: "Air Washer Units",
    shortName: "Air Washer",
    category: "hvac",
    summary: "Water-spray cooling, humidifying and air cleaning.",
    whatIsIt:
      "An air washer sprays water into the air stream. It cools, adds humidity and washes out dust at the same time. It suits textile mills, printing units and large sheds where humidity matters.",
    image: "/images/products/air-washer.webp",
    imageAlt: "Industrial air washer unit",
    features: [
      "Spray nozzles for even water spread",
      "SS 304 water tank with auto level control",
      "Eliminators stop water carry-over",
      "Pre-filter and after-filter sections",
      "Automatic humidity control with sensors",
      "Easy drain and clean-out access",
    ],
    specs: [
      { label: "Airflow capacity", airflow: { cfm: [2000, 100000] } },
      { label: "Humidity control range", value: "40% – 95% RH" },
      { label: "Water use", value: "0.5 – 5 L/min per unit" },
      { label: "Casing material", value: "MS powder coated / SS 304" },
      { label: "Nozzle material", value: "Brass / stainless steel" },
      { label: "Fan type", value: "Centrifugal / axial" },
      { label: "Power supply", value: "415 V, 3-phase, 50 Hz" },
      { label: "Pump head", value: "Up to 30 m" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Textile spinning and weaving mills",
      "Printing and packaging units",
      "Foundries and metal processing",
      "Warehouses",
      "Agricultural storage",
      "Paper and pulp plants",
    ],
  },
  {
    slug: "dehumidifiers",
    name: "Dehumidifiers",
    shortName: "Dehumidifier",
    category: "hvac",
    summary: "Exact humidity control for moisture-sensitive work.",
    whatIsIt:
      "A dehumidifier removes extra moisture from the air. This protects products and machines from damp, rust and mould. We offer refrigerant and desiccant types.",
    image: "/images/products/dehumidifier.webp",
    imageAlt: "Industrial dehumidifier unit",
    features: [
      "Refrigerant and desiccant wheel options",
      "Digital humidity controller",
      "Auto-defrost for low-temperature use",
      "Continuous drain or internal tank",
      "Remote monitoring via BMS / RS485 Modbus",
      "Portable or ducted models",
    ],
    specs: [
      { label: "Moisture removal", value: "20 – 5,000 L/day" },
      { label: "Humidity control", value: "30% – 90% RH" },
      { label: "Operating temperature", value: "-20°C to +50°C" },
      { label: "Refrigerant", value: "Lower-GWP refrigerant options where the project allows" },
      { label: "Airflow", airflow: { m3h: [200, 10000] } },
      { label: "Casing", value: "Powder-coated steel / SS 304" },
      { label: "Power supply", value: "230 V single-phase / 415 V 3-phase, 50 Hz" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Pharma storage and production",
      "Food and beverage processing",
      "Electronics and PCB assembly",
      "Museums and record rooms",
      "Indoor swimming pools",
      "Construction and repair sites",
    ],
  },
  {
    slug: "evaporative-cooling",
    name: "Evaporative Cooling",
    shortName: "Evaporative Cooler",
    category: "hvac",
    summary: "Low-power cooling for large open sheds and halls.",
    whatIsIt:
      "Evaporative coolers cool air by passing it through wet pads. They use no compressor and no refrigerant. They bring in fresh, filtered outside air for factories, warehouses and halls.",
    image: "/images/products/evaporative.webp",
    imageAlt: "Evaporative air cooler for industrial sheds",
    features: [
      "Cellulose or rigid media cooling pads",
      "Anti-scaling water distribution nozzles",
      "Variable speed fan (VFD controlled)",
      "Automatic water level float valve",
      "Louvres to direct airflow",
      "No refrigerant needed",
    ],
    specs: [
      { label: "Cooling airflow capacity", airflow: { cfm: [1000, 50000] } },
      { label: "Pad thickness", value: "100 mm / 150 mm" },
      { label: "Water flow rate", value: "5 – 50 L/min" },
      { label: "Media type", value: "Cellulose / rigid corrugated PVC" },
      { label: "Power use", value: "0.5 – 5 kW (typical)" },
      { label: "Casing material", value: "UV-stabilised plastic / GI steel" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Factories and plants",
      "Warehouses and logistics centres",
      "Poultry farms and greenhouses",
      "Sports halls and event venues",
      "Outdoor work areas",
      "Pre-cooling for condensers and chillers",
    ],
  },
  {
    slug: "fresh-air-units",
    name: "Fresh Air Units",
    shortName: "Fresh Air Unit",
    category: "hvac",
    summary: "Steady fresh air with heat recovery to save energy.",
    whatIsIt:
      "A fresh air unit (FAU) brings treated outside air into rooms all the time. A heat recovery wheel or plate takes energy from the exhaust air. This lowers the cooling load.",
    image: "/images/products/fresh-air.webp",
    imageAlt: "Fresh air handling unit",
    features: [
      "Rotary heat recovery wheel option",
      "Plate heat exchanger option",
      "Pre-filter and fine filter stages",
      "Cooling and heating coil sections",
      "Variable speed supply and exhaust fans",
      "CO₂ / air quality based control",
    ],
    specs: [
      { label: "Fresh air capacity", airflow: { cfm: [500, 50000] } },
      { label: "Heat recovery", value: "Rotary wheel / plate heat exchanger" },
      { label: "Filter stages", value: "Pre-filter + fine filter" },
      { label: "Casing insulation", value: "50 mm PUF panels" },
      { label: "Fan type", value: "Backward-curved EC fan" },
      { label: "Controls", value: "Modbus RTU / BACnet compatible" },
      { label: "Power supply", value: "415 V, 3-phase, 50 Hz" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Offices and IT parks",
      "Hospitals",
      "Hotels and resorts",
      "Malls and shops",
      "Schools and colleges",
      "Residential towers",
    ],
  },
  {
    slug: "fan-coil-units",
    name: "Fan Coil Units",
    shortName: "Fan Coil Unit",
    category: "hvac",
    summary: "Room-by-room cooling and heating for buildings.",
    whatIsIt:
      "A fan coil unit (FCU) cools or heats one room or zone using chilled or hot water. It comes in cassette, concealed, floor and ducted types. EC motors keep it quiet.",
    image: "/images/products/fcu.webp",
    imageAlt: "Ceiling fan coil unit",
    features: [
      "2-pipe and 4-pipe options",
      "Cassette, concealed, console and vertical types",
      "Low-noise EC fan motors",
      "Copper tube, aluminium fin coil",
      "Washable filters",
      "Works with smart thermostats and BMS",
    ],
    specs: [
      { label: "Cooling capacity", value: "0.5 – 15 kW per unit" },
      { label: "Airflow", airflow: { m3h: [150, 2500] } },
      { label: "Noise level", value: "25 – 45 dB(A)" },
      { label: "Water pipe size", value: "DN15 – DN25" },
      { label: "Chilled water temperature", value: "7°C / 12°C" },
      { label: "Hot water temperature", value: "45°C / 40°C" },
      { label: "Power supply", value: "230 V, single-phase, 50 Hz" },
      { label: "Control", value: "0–10 V / on-off / modulating valve" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Offices and co-working spaces",
      "Hotels and service apartments",
      "Hospital rooms",
      "Shops and showrooms",
      "Apartments",
      "Server rooms (extra cooling)",
    ],
  },
  {
    slug: "industrial-scrubbers",
    name: "Industrial Scrubbers",
    shortName: "Industrial Scrubber",
    category: "hvac",
    summary: "Removes dust, fumes and mist from process exhaust.",
    whatIsIt:
      "A scrubber cleans dust, fumes, mist and gases from factory exhaust before it goes out. We make wet, dry and venturi types. They help protect workers, machines and the area around the plant.",
    image: "/images/products/scrubber.webp",
    imageAlt: "Industrial wet scrubber tower",
    features: [
      "Wet, dry and venturi types",
      "High-efficiency mist eliminators",
      "PP, FRP or SS build for corrosive service",
      "Automatic pH control for wet scrubbers",
      "Packed tower for gas absorption",
      "Fan and stack supplied together",
    ],
    specs: [
      { label: "Airflow capacity", airflow: { m3h: [1000, 200000] } },
      { label: "Scrubbing stages", value: "Single / multi-stage packed tower and venturi" },
      { label: "Material of construction", value: "PP / FRP / SS 316L" },
      { label: "Operating temperature", value: "Up to 200°C" },
      { label: "Inlet dust load", value: "Up to 50 g/Nm³" },
      { label: "Pressure drop", value: "50 – 500 mmWC" },
      { label: "pH control range", value: "2 – 12" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Chemical and petrochemical plants",
      "Pharma API production",
      "Fertiliser and pesticide plants",
      "Metal plating and surface treatment",
      "Incineration and waste treatment",
      "Cement and ceramic plants",
    ],
  },
  {
    slug: "clean-room-systems",
    name: "Clean Room Systems",
    shortName: "Clean Room System",
    category: "hvac",
    summary: "Controlled air for pharma and electronics clean rooms.",
    whatIsIt:
      "A clean room system controls temperature, humidity, pressure and dust in a room. It uses HEPA or ULPA filters. We handle airflow design, equipment, installation support and commissioning.",
    image: "/images/products/cleanroom.webp",
    imageAlt: "Clean room with modular wall panels",
    features: [
      "HEPA / ULPA terminal filter units",
      "Laminar flow air supply",
      "Positive or negative pressure control",
      "Temperature and humidity control",
      "Stainless steel flush panels and coved corners",
      "Commissioning documents supplied",
    ],
    specs: [
      { label: "Airflow design", value: "Laminar and turbulent flow" },
      { label: "Filter type", value: "HEPA / ULPA terminal filters" },
      { label: "Air changes per hour", value: "Designed for each project" },
      { label: "Temperature control", value: "18°C – 25°C ± 0.5°C" },
      { label: "Humidity control", value: "30% – 60% RH ± 2%" },
      { label: "Pressure difference", value: "5 – 20 Pa between zones" },
      { label: "Panel options", value: "Flush GI / stainless steel modular panels" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Pharma tablet and sterile production",
      "Biotech and vaccine plants",
      "Semiconductor and electronics",
      "Medical device assembly",
      "Aerospace parts",
      "Research labs",
    ],
  },
  {
    slug: "ventilation-systems",
    name: "Ventilation Systems",
    shortName: "Ventilation System",
    category: "hvac",
    summary: "Supply, exhaust and make-up air for any building.",
    whatIsIt:
      "We design supply air, exhaust air and make-up air systems. They improve comfort, dilute fumes and extract smoke. Options include high-bay factory fans and basement jet fans.",
    image: "/images/products/ventilation.webp",
    imageAlt: "Industrial ventilation fans and ducting",
    features: [
      "Axial, centrifugal and mixed-flow fans",
      "Duct design for low pressure drop",
      "Smoke extraction and high-temperature options",
      "Basement jet fan systems",
      "Roof-mounted supply and extract units",
      "Louvres and dampers for airflow control",
    ],
    specs: [
      { label: "Airflow range", airflow: { m3h: [500, 500000] } },
      { label: "Fan types", value: "Axial / centrifugal / mixed flow" },
      { label: "Static pressure", value: "Up to 200 mmWC" },
      { label: "Duct material", value: "GI / SS / FRP / spiral" },
      { label: "High-temperature options", value: "Smoke extract assemblies made for each project" },
      { label: "Noise control", value: "Silencers and vibration isolators" },
      { label: "Drive", value: "Direct / belt / VFD" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Factories and plants",
      "Basement car parks",
      "Warehouses and cold storage",
      "Commercial kitchens",
      "Tunnels and metro",
      "Atriums and high-rise buildings",
    ],
  },
  {
    slug: "exhaust-units",
    name: "Exhaust Units",
    shortName: "Exhaust Unit",
    category: "hvac",
    summary: "Removes heat, smoke, fumes and stale air.",
    whatIsIt:
      "Exhaust units pull out heat, moisture, smells and fumes from a space. They come in inline, roof, wall and ducted types. They work alone or with a supply air system.",
    image: "/images/products/exhaust-unit.webp",
    imageAlt: "Roof-mounted exhaust unit",
    features: [
      "Roof, wall and inline mounting",
      "Backward-curved and axial impellers",
      "VFD speed control",
      "Weatherproof aluminium / GI / FRP casing",
      "Built-in backdraft damper",
      "High-temperature models up to 200°C",
    ],
    specs: [
      { label: "Airflow capacity", airflow: { m3h: [200, 100000] } },
      { label: "Static pressure", value: "Up to 100 mmWC" },
      { label: "Casing material", value: "GI / aluminium / FRP / SS" },
      { label: "Motor type", value: "IE3 / EC motor" },
      { label: "Maximum operating temperature", value: "Up to 200°C (special models)" },
      { label: "Noise level", value: "45 – 75 dB(A) at 1 m" },
      { label: "Power supply", value: "230 V / 415 V, 50 Hz" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Commercial kitchens and restaurants",
      "Workshops and factories",
      "Car parks and basements",
      "Chemical stores",
      "Toilets and locker rooms",
      "Paint booths and spray areas",
    ],
  },
  {
    slug: "biogas-dehumidifier-refrigerated-type",
    name: "Biogas Dehumidifier – Refrigerated Type",
    shortName: "Biogas Dehumidifier (Refrigerated)",
    category: "biogas",
    summary: "Removes water from raw biogas to protect gas engines.",
    whatIsIt:
      "This unit chills raw biogas so the water in it condenses and drains out. Drier gas protects gas engines from rust and damage and burns better. It is a fully automatic stainless steel skid.",
    image: "/images/products/biogas-dehumidifier-refrigerated.webp",
    imageAlt: "Skid-mounted refrigerated biogas dehumidifier",
    features: [
      "Air-cooled or water-cooled condenser",
      "Fully automatic, single skid design",
      "Dew point up to 3°C (ATM)",
      "Very low gas-side pressure drop",
      "Stainless steel build for biogas service",
      "Non-ozone-depleting refrigerant",
    ],
    specs: [
      { label: "Operation", value: "Automatic" },
      { label: "Design", value: "Customised" },
      { label: "Capacity", value: "300 to 2,000 Nm³/h" },
      { label: "Operating pressure", value: "0.1 to 0.3 kg/cm²(g)" },
      { label: "Inlet biogas temperature", value: "Up to 40°C" },
      { label: "Outlet relative humidity", value: "Less than 60%" },
      { label: "Dew point", value: "Up to 3°C (ATM)" },
      { label: "Condenser type", value: "Water cooled / air cooled" },
      { label: "Material of construction (MOC)", value: "Stainless steel" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Sugar mills and distilleries",
      "Breweries",
      "Landfill gas drying",
      "Sewage and effluent treatment plants",
      "Biogas engines and power generation",
      "Organic waste-to-energy plants",
    ],
  },
  {
    slug: "biogas-dryer-heatless-type",
    name: "Biogas Dryer – Heatless Type",
    shortName: "Biogas Dryer (Heatless)",
    category: "biogas",
    summary: "Twin-tower dryer for CBG, dew point down to -40°C.",
    whatIsIt:
      "This dryer uses two towers filled with molecular sieve. One tower dries the gas while the other regenerates. You get dry biogas all the time, ready for CBG filling.",
    image: "/images/products/biogas-dryer-heatless.webp",
    imageAlt: "Twin-tower heatless biogas dryer",
    features: [
      "Suitable for all types of biogas",
      "Twin towers with special-grade molecular sieve",
      "Fully automatic cycle",
      "Single skid for easy installation",
      "Dew point up to -40°C (ATM)",
      "Low running and maintenance cost",
    ],
    specs: [
      { label: "Operation", value: "Automatic" },
      { label: "Design", value: "Customised" },
      { label: "Capacity", value: "200 to 3,000 Nm³/h" },
      { label: "Operating pressure", value: "5 to 15 kg/cm²(g)" },
      { label: "Inlet biogas temperature", value: "Up to 30°C" },
      { label: "Dew point", value: "-40°C (ATM)" },
      { label: "Type", value: "Twin tower (molecular sieve desiccant)" },
      { label: "Installation", value: "Single skid mounted" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Compressed biogas (CBG) plants",
      "Sugar mills",
      "Breweries",
      "Landfill gas drying",
      "Effluent treatment plants",
      "Biogas pipelines",
    ],
  },
  {
    slug: "biogas-dryer-externally-heated-type",
    name: "Biogas Dryer – Externally Heated Type",
    shortName: "Biogas Dryer (Externally Heated)",
    category: "biogas",
    summary: "Deep drying with very low gas loss, down to -60°C.",
    whatIsIt:
      "This twin-tower dryer has an external heater. It uses dry, hot biogas to regenerate the desiccant, so very little gas is lost. Dew point is -40°C, and -60°C is possible on request.",
    image: "/images/products/biogas-dryer-externally-heated.webp",
    imageAlt: "Externally heated twin-tower biogas dryer",
    features: [
      "Suitable for all types of biogas",
      "Twin towers with external heater fitted",
      "Regenerates with dry hot biogas",
      "Very low purge loss compared to heatless dryers",
      "Dew point up to -60°C (ATM) on request",
      "Fully automatic, single skid",
    ],
    specs: [
      { label: "Operation", value: "Automatic" },
      { label: "Design", value: "Customised" },
      { label: "Capacity", value: "200 to 3,000 Nm³/h" },
      { label: "Operating pressure", value: "5 to 15 kg/cm²(g)" },
      { label: "Inlet biogas temperature", value: "Up to 30°C" },
      { label: "Dew point", value: "-40°C (-60°C possible on request)" },
      { label: "Type", value: "Twin tower with external heater" },
      { label: "Purge loss", value: "Very low (hot biogas regeneration)" },
      { label: "Price", value: "Price on request" },
    ],
    uses: [
      "Compressed biogas (CBG) plants",
      "Sugar mills",
      "Breweries",
      "Landfill gas drying",
      "Effluent treatment plants",
      "Biogas upgrading lines",
    ],
  },
]

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

/** Three related products: same category first, then others. */
export function getRelated(slug: string, count = 3): Product[] {
  const current = getProduct(slug)
  if (!current) return []
  const same = products.filter((p) => p.slug !== slug && p.category === current.category)
  const others = products.filter((p) => p.slug !== slug && p.category !== current.category)
  return [...same, ...others].slice(0, count)
}

/** Products shown on the home page. */
export const popularSlugs = [
  "air-handling-units",
  "air-washer-units",
  "fresh-air-units",
  "dehumidifiers",
  "industrial-scrubbers",
  "clean-room-systems",
]

/** Options for the enquiry form "Product" field. */
export const enquiryProductOptions: { value: string; label: string }[] = [
  ...products.map((p) => ({ value: p.slug, label: p.shortName })),
  { value: "clinox", label: "ClinoX urban furniture" },
  { value: "other", label: "Other / not sure yet" },
]
