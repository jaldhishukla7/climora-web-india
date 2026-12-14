/** Shared page text: industries, why Climora, how it works, sustainability. */

export interface Industry {
  name: string
  text: string
  image: string
}

export const industries: Industry[] = [
  {
    name: "Pharmaceutical",
    text: "Clean room HVAC, HEPA filtration and pressure control.",
    image: "/images/industries/pharma.webp",
  },
  {
    name: "Food Processing",
    text: "Hygienic air, humidity control and process ventilation.",
    image: "/images/industries/food.webp",
  },
  {
    name: "Chemical",
    text: "Fume extraction and corrosion-resistant scrubbers.",
    image: "/images/industries/chemical.webp",
  },
  {
    name: "Textile",
    text: "Air washers for humidity and dust control.",
    image: "/images/industries/textile.webp",
  },
  {
    name: "Data Centres",
    text: "Steady cooling and air handling for server rooms.",
    image: "/images/industries/datacenter.webp",
  },
  {
    name: "Commercial",
    text: "Fresh air and comfort cooling for offices, malls and hospitals.",
    image: "/images/industries/commercial.webp",
  },
  {
    name: "Hotels & Restaurants",
    text: "Guest comfort, fresh air and kitchen exhaust ventilation.",
    image: "/images/industries/hotels.webp",
  },
]

export const whyClimora = [
  { title: "Made to your size", text: "Every unit is sized for your site and airflow." },
  { title: "Energy saving", text: "EC fans, VFDs and heat recovery cut power use." },
  { title: "Quality checked before dispatch", text: "Each unit is inspected before it leaves our works." },
  { title: "Service and spares support", text: "We help with service and spare parts after supply." },
]

export const howItWorks = [
  { title: "Share your need", text: "Call, WhatsApp or send the form." },
  { title: "We design and quote", text: "We size the system and send a quotation." },
  { title: "We make and check", text: "We build and inspect before dispatch." },
  { title: "Delivery and support", text: "We deliver and help with installation and service." },
]

/** From the US site's sustainability section. */
export const sustainability = [
  {
    title: "Energy efficient design",
    text: "Systems built to use less power for the same airflow.",
  },
  {
    title: "Greener choices",
    text: "Lower-GWP refrigerant options where the project allows.",
  },
  {
    title: "Smart controls",
    text: "BMS-ready controls run fans only as much as needed.",
  },
]

export const productGroups = [
  {
    title: "HVAC & Air Systems",
    text: "AHUs, air washers, fresh air units, scrubbers, clean rooms and more.",
    image: "/images/products/ahu.webp",
    href: "/products?type=hvac",
  },
  {
    title: "Biogas Dryers",
    text: "Dehumidifiers and dryers for biogas engines and CBG plants.",
    image: "/images/products/biogas-dryer-heatless.webp",
    href: "/products?type=biogas",
  },
  {
    title: "ClinoX Urban Furniture",
    text: "Benches, bins, bollards, shelters and more in metal.",
    image: "/images/clinox/clinox-benches.webp",
    href: "/products/clinox",
  },
]

export const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
]
