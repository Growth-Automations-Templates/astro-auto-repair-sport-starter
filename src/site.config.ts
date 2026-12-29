import type { SiteConfig } from './facts/facts';

export type { SiteConfig };

export const siteConfig: SiteConfig = {
  factsVersion: 1,
  language: "en",
  name: "Copperline Auto Repair",
  tagline: "Independent auto repair that shows you the worn part.",
  description: "Copperline Auto Repair is an independent four-bay shop in Indianapolis for brakes, check engine lights, oil changes, suspension, tires and alignment, and pre-purchase inspections. We text you photos and call before any work beyond the estimate.",
  url: "https://example.com",
  businessType: "auto-repair",
  look: "sport",
  lookPalette: false,
  logo: { src: "", alt: "" },
  contact: {
    phone: "(317) 555-0142",
    email: "hello@example.com",
    address: {
      street: "",
      city: "Indianapolis",
      state: "IN",
      zip: "46220",
      country: "US",
    },
  },
  social: {
  },
  hours: [
    { id: "weekdays", days: ["mo", "tu", "we", "th", "fr"], opens: "07:30", closes: "18:00", closed: false, label: "" },
    { id: "saturday", days: ["sa"], opens: "08:00", closes: "13:00", closed: false, label: "" },
    { id: "sunday", days: ["su"], opens: "", closes: "", closed: true, label: "" },
  ],
  serviceArea: {
    places: [
      { id: "indianapolis", name: "Indianapolis", kind: "city" },
      { id: "lawrence", name: "Lawrence", kind: "city" },
      { id: "carmel", name: "Carmel", kind: "city" },
      { id: "fishers", name: "Fishers", kind: "city" },
      { id: "marion-county", name: "Marion County", kind: "county" },
    ],
  },
  services: [
    { id: "brake-repair", name: "Brake repair", description: "Pads, rotors, calipers, hoses and fluid flushes, with pad and rotor measurements sent to you by text." },
    { id: "check-engine-and", name: "Check engine and diagnostics", description: "A scan plus pinpoint testing to find the part that actually failed, for $129, which is credited toward the repair within 30 days." },
    { id: "oil-changes", name: "Oil changes", description: "Conventional, synthetic blend and full synthetic oil changes in about 45 minutes, with a written check of tires, brakes and fluids." },
    { id: "suspension-and-steering", name: "Suspension and steering", description: "Struts, shocks, control arms, ball joints and tie rods for clunks, wandering and uneven tire wear." },
    { id: "tires-and-alignment", name: "Tires and alignment", description: "Tire sales, mounting and balancing, and four-wheel alignments with a before-and-after printout." },
    { id: "pre-purchase-inspections", name: "Pre-purchase inspections", description: "A 90-minute, $149 inspection of a used car before you buy, with a photo report texted the same day." },
    { id: "hybrid-service", name: "Hybrid service", description: "Brakes, cooling systems, 12-volt batteries and diagnostics on most hybrids, including regenerative braking checks." },
    { id: "batteries-and-charging", name: "Batteries and charging", description: "Battery, starter and alternator testing, so you replace only the part that failed." },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: [{ id: "links", heading: "Quick links", links: [{ label: "Privacy policy", href: "/privacy" }] }],
  footer: { contactHeading: "Contact", hoursHeading: "Hours", legal: "" },
};

export const { navigation } = siteConfig;
export default siteConfig;
