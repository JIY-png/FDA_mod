// Sample/mock data for the non-production prototype.
export type Product = {
  regNo: string;
  name: string;
  type: "Drug" | "Food" | "Cosmetic" | "Medical Device";
  company: string;
  status: "Valid" | "Expired" | "Suspended";
  validUntil: string;
};

export const products: Product[] = [
  { regNo: "DR-XY12345", name: "Paracetamol 500 mg Tablet", type: "Drug", company: "Sample Pharma Inc.", status: "Valid", validUntil: "2028-03-15" },
  { regNo: "FR-4000012345", name: "Vitamin C Food Supplement", type: "Food", company: "HealthyLife Foods Corp.", status: "Valid", validUntil: "2027-09-01" },
  { regNo: "CDRR-NCR-CN-0001", name: "Glow Whitening Cream", type: "Cosmetic", company: "BeautyPH Trading", status: "Suspended", validUntil: "2026-05-20" },
  { regNo: "CMDR-2024-00987", name: "Digital Thermometer", type: "Medical Device", company: "MedTech Philippines", status: "Expired", validUntil: "2025-12-31" },
  { regNo: "DR-XY54321", name: "Amoxicillin 500 mg Capsule", type: "Drug", company: "Sample Pharma Inc.", status: "Valid", validUntil: "2027-11-30" },
];

export const services = [
  {
    icon: "Pill",
    img: "/images/service-drugs.svg",
    href: "/citizens-charter#drugs",
    title: "Drugs & Medicines",
    filTitle: "Mga Gamot",
    text: "Registration, licensing and guidelines for pharmaceutical products.",
    filText: "Rehistrasyon, paglilisensya at mga gabay para sa mga produktong parmasyutiko.",
  },
  {
    icon: "Utensils",
    img: "/images/service-food.svg",
    href: "/citizens-charter#food",
    title: "Food Products",
    filTitle: "Mga Produktong Pagkain",
    text: "Food supplements, processed food and food establishment licensing.",
    filText: "Mga food supplement, naprosesong pagkain at lisensya ng mga establisimyento ng pagkain.",
  },
  {
    icon: "SprayCan",
    img: "/images/service-cosmetics.svg",
    href: "/citizens-charter#cosmetics",
    title: "Cosmetics",
    filTitle: "Mga Kosmetiko",
    text: "Notification and safety requirements for cosmetic products.",
    filText: "Notipikasyon at mga patakaran sa kaligtasan para sa mga produktong kosmetiko.",
  },
  {
    icon: "Stethoscope",
    img: "/images/service-devices.svg",
    href: "/citizens-charter#devices",
    title: "Medical Devices",
    filTitle: "Mga Kagamitang Medikal",
    text: "Device registration, classification and in-vitro diagnostics.",
    filText: "Rehistrasyon ng kagamitang medikal, klasipikasyon at in-vitro diagnostics.",
  },
  {
    icon: "FlaskConical",
    img: "/images/service-household.svg",
    href: "/citizens-charter#household",
    title: "Household Hazardous Substances",
    filTitle: "Mga Mapanganib na Produktong Pambahay",
    text: "Rules for urban pesticides and toxic household products.",
    filText: "Mga alituntunin para sa mga pestisidyo at nakalalasong produktong pambahay.",
  },
  {
    icon: "ClipboardList",
    img: "/images/service-charter.svg",
    href: "/citizens-charter#charter",
    title: "Citizen's Charter",
    filTitle: "Citizen's Charter",
    text: "Service requirements, fees and processing times in plain language.",
    filText: "Mga kinakailangan sa serbisyo, bayarin at oras ng pagproseso sa simpleng wika.",
  },
];

export type Advisory = { id: number; date: string; title: string; category: "Drugs" | "Food" | "Cosmetics" | "Devices"; kind: "Advisory" | "Issuance" };

export const advisories: Advisory[] = [
  { id: 1, date: "2026-11-20", title: "Public Health Warning: Unregistered food supplement sold online", category: "Food", kind: "Advisory" },
  { id: 2, date: "2026-11-14", title: "Advisory on counterfeit paracetamol tablets in circulation", category: "Drugs", kind: "Advisory" },
  { id: 3, date: "2026-11-05", title: "Warning against unnotified skin-whitening cream products", category: "Cosmetics", kind: "Advisory" },
  { id: 4, date: "2026-10-28", title: "Circular: Updated guidelines on medical device registration", category: "Devices", kind: "Issuance" },
  { id: 5, date: "2026-10-12", title: "Circular: Revised fees for product registration", category: "Drugs", kind: "Issuance" },
];

export const faqs = [
  { q: "How do I check if a product is FDA-registered?", a: "Type the product name or registration number in the verification box at the top of the page, optionally pick a product type, then press “Verify product”." },
  { q: "What does 'Expired' or 'Suspended' mean?", a: "Expired means the registration was not renewed. Suspended means the FDA has temporarily halted its sale. Avoid buying either, and report sellers using the button below." },
  { q: "How do I report an unregistered or harmful product?", a: "Use the eSumbong report button. Prepare the product name, where you bought it and a photo of the label." },
  { q: "Can I use the keyboard only?", a: "Yes. Press Tab to move, Enter to activate, arrow keys in the search suggestions, and Esc to close them. Use “Skip to main content” on first Tab." },
];

