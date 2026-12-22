/**
 * ============================================================================
 * ATELIER SOLIS — SINGLE-FILE STUDIO & COMMISSION CONFIGURATION
 * Easily customize brand identity, commissions, materials, and studio locations.
 * ============================================================================
 */

export type ProjectTypology = "Residences" | "Interiors" | "Hospitality";

export interface ArchitecturalProject {
  slug: string;
  index: string;
  title: string;
  location: string;
  year: string;
  area: string;
  typology: ProjectTypology;
  leadArchitect: string;
  heroImage: string;
  galleryImages: string[];
  aspect: "wide" | "portrait";
  summary: string;
  narrative: string[];
  materials: string[];
  highlights: { label: string; value: string }[];
}

export interface MaterialSample {
  id: string;
  name: string;
  origin: string;
  finish: string;
  swatchHex: string;
  grainNote: string;
  description: string;
  featuredIn: string;
}

export const studioConfig = {
  name: "Atelier Solis",
  monogram: "AS",
  tagline: "Spaces carved from light & stone.",
  subline:
    "An international architecture and spatial interior practice crafting monolithic residences, quiet sanctuaries, and enduring hospitality spaces across Lagos, Lisbon, and London.",
  founded: "2012",
  email: "commissions@ateliersolis.studio",
  phone: "+234 703 350 1631",
  offices: [
    {
      city: "Lagos",
      address: "14 Bourdillon Road, Ikoyi",
      region: "Nigeria",
      tz: "Africa/Lagos",
    },
    {
      city: "Lisbon",
      address: "Rua do Alecrim 48, Chiado",
      region: "Portugal",
      tz: "Europe/Lisbon",
    },
    {
      city: "London",
      address: "22 Redchurch Street, Shoreditch",
      region: "United Kingdom",
      tz: "Europe/London",
    },
  ],
  metrics: [
    { value: "14", label: "Years of Practice" },
    { value: "38", label: "Built Commissions" },
    { value: "03", label: "Global Studios" },
    { value: "06", label: "AD100 Features" },
  ],
  process: [
    {
      step: "01",
      title: "Site & Solar Study",
      detail:
        "We begin by mapping prevailing winds, seasonal sun angles, and surrounding geology so the structure breathes naturally before a single line is drawn.",
    },
    {
      step: "02",
      title: "Monolithic Massing",
      detail:
        "Sculpted volumes balance shelter and openness — pairing cantilevered shade planes with tranquil water courts and framed horizon sightlines.",
    },
    {
      step: "03",
      title: "Material Provenance",
      detail:
        "Every stone slab, smoked oak plank, and aged brass profile is sourced directly from partner quarries and European millwork ateliers.",
    },
    {
      step: "04",
      title: "Turnkey Craft",
      detail:
        "Our architects oversee structural pours, custom joinery, lighting commissioning, and acoustic calibration through private handover.",
    },
  ],
  materials: [
    {
      id: "travertine",
      name: "Roman Navona Travertine",
      origin: "Tivoli, Italy",
      finish: "Honed & Unfilled",
      swatchHex: "#DDD5C5",
      grainNote: "Open-pore sedimentary veining with warm ivory depth",
      description:
        "Cut along the vein to emphasize horizontal calm across double-height walls and monolithic hearths. Absorbs afternoon glare while warming to amber at dusk.",
      featuredIn: "Ikoyi Monolith House · Kensington Limestone Loft",
    },
    {
      id: "concrete",
      name: "Board-Formed Architectural Concrete",
      origin: "Cast In-Situ · Custom Warm Aggregate",
      finish: "Raw Cedar-Grain Impression",
      swatchHex: "#9A968E",
      grainNote: "Tactile timber shuttering imprint with mineral patina",
      description:
        "Poured using rough-sawn cedar formwork so raw structural mass carries the quiet warmth of natural timber grain.",
      featuredIn: "Comporta Cliff Pavilion · Abuja Courtyard Sanctuary",
    },
    {
      id: "oak",
      name: "Smoked European White Oak",
      origin: "Black Forest, Germany",
      finish: "Hand-Brushed Matte Oil",
      swatchHex: "#4E3D30",
      grainNote: "Deep umber tannin richness with low-sheen tactile grain",
      description:
        "Used for full-height pivot doors, bespoke library shelving, and acoustic ceiling slats — grounding cool stone volumes with organic intimacy.",
      featuredIn: "Kensington Limestone Loft · Ikoyi Monolith House",
    },
    {
      id: "terracotta",
      name: "Compacted Rammed Earth",
      origin: "Central Nigeria Clay & Mineral Pigments",
      finish: "Layered Hand-Tamped Strata",
      swatchHex: "#B4532A",
      grainNote: "Natural thermal mass with striated sienna earth bands",
      description:
        "Engineered for passive equatorial cooling — thick rammed-earth colonnades keep interior courtyards up to 6°C cooler without mechanical noise.",
      featuredIn: "Abuja Courtyard Sanctuary",
    },
  ] as MaterialSample[],
  projects: [
    {
      slug: "ikoyi-monolith-house",
      index: "01",
      title: "Ikoyi Monolith House",
      location: "Ikoyi, Lagos",
      year: "2026",
      area: "1,180 m²",
      typology: "Residences",
      leadArchitect: "Tomiwa Solis, RIBA",
      heroImage: "/images/villa-ikoyi.jpg",
      galleryImages: [
        "/images/villa-ikoyi.jpg",
        "/images/staircase-detail.jpg",
        "/images/loft-kensington.jpg",
      ],
      aspect: "wide",
      summary:
        "A cantilevered limestone and board-formed concrete private residence organized around a 24-meter reflecting pool and sculpted shade courts.",
      narrative: [
        "Conceived as a serene refuge from the kinetic energy of Lagos, Ikoyi Monolith House replaces conventional perimeter walls with layered travertine planes and deep cantilevered roofs that shield glazing from harsh midday sun.",
        "Upon arrival, visitors cross a still black-basalt water court before entering a double-height travertine gallery where diagonal daylight tracks slowly across raw stone throughout the afternoon.",
        "Every interior threshold dissolves completely via motorized 4.2-meter bronze glass sliders, uniting the main salon, outdoor dining loggia, and 24-meter infinity pool into one continuous horizontal pavilion.",
      ],
      materials: [
        "Roman Navona Travertine",
        "Board-Formed Concrete",
        "Smoked European Oak",
        "Aged Architectural Bronze",
      ],
      highlights: [
        { label: "Location", value: "Ikoyi, Lagos" },
        { label: "Floor Area", value: "1,180 m²" },
        { label: "Completion", value: "2026" },
        { label: "Typology", value: "Private Residence" },
      ],
    },
    {
      slug: "abuja-courtyard-sanctuary",
      index: "02",
      title: "Abuja Courtyard Sanctuary",
      location: "Maitama, Abuja",
      year: "2025",
      area: "940 m²",
      typology: "Residences",
      leadArchitect: "Elena Vasconcelos",
      heroImage: "/images/courtyard-abuja.jpg",
      galleryImages: [
        "/images/courtyard-abuja.jpg",
        "/images/staircase-detail.jpg",
        "/images/villa-ikoyi.jpg",
      ],
      aspect: "portrait",
      summary:
        "Rammed-earth terracotta colonnades and a shallow reflecting water court engineered for passive tropical cooling and meditative stillness.",
      narrative: [
        "Set on a quiet ridge in Maitama, this residence draws from centuries-old West African courtyard typologies, reinterpreted through razor-sharp monolithic proportions and layered rammed-earth walls.",
        "A central open-sky reflecting basin cools prevailing breezes as they move through shaded concrete colonnades, creating an acoustic oasis filled only with the soft sound of water and rustling palms.",
      ],
      materials: [
        "Compacted Rammed Earth",
        "Board-Formed Concrete",
        "Honed Limestone Paving",
        "Brushed Brass",
      ],
      highlights: [
        { label: "Location", value: "Maitama, Abuja" },
        { label: "Floor Area", value: "940 m²" },
        { label: "Completion", value: "2025" },
        { label: "Typology", value: "Private Residence" },
      ],
    },
    {
      slug: "comporta-cliff-pavilion",
      index: "03",
      title: "Comporta Cliff Pavilion",
      location: "Comporta, Portugal",
      year: "2025",
      area: "760 m²",
      typology: "Hospitality",
      leadArchitect: "Tomiwa Solis, RIBA",
      heroImage: "/images/pavilion-comporta.jpg",
      galleryImages: [
        "/images/pavilion-comporta.jpg",
        "/images/loft-kensington.jpg",
        "/images/staircase-detail.jpg",
      ],
      aspect: "wide",
      summary:
        "A private coastal retreat perched above the Atlantic horizon, uniting monolithic concrete shelter with warm glowing timber interiors at dusk.",
      narrative: [
        "Anchored into coastal sandstone overlooking the Atlantic, Comporta Cliff Pavilion is an intimate 6-suite private hospitality sanctuary designed to frame uninterrupted ocean sunsets.",
        "By day, the pavilion reads as a quiet horizontal stone line tucked beneath the dunes; at dusk, concealed warm 2700K architectural coves transform the cliffside into a glowing lantern above the surf.",
      ],
      materials: [
        "Board-Formed Concrete",
        "Weathered Atlantic Cedar",
        "Portuguese Moleanos Limestone",
        "Linen Acoustic Plaster",
      ],
      highlights: [
        { label: "Location", value: "Comporta, Portugal" },
        { label: "Floor Area", value: "760 m²" },
        { label: "Completion", value: "2025" },
        { label: "Typology", value: "Boutique Hospitality" },
      ],
    },
    {
      slug: "kensington-limestone-loft",
      index: "04",
      title: "Kensington Limestone Loft",
      location: "Kensington, London",
      year: "2026",
      area: "485 m²",
      typology: "Interiors",
      leadArchitect: "Marcus Lindholm",
      heroImage: "/images/loft-kensington.jpg",
      galleryImages: [
        "/images/loft-kensington.jpg",
        "/images/staircase-detail.jpg",
        "/images/courtyard-abuja.jpg",
      ],
      aspect: "portrait",
      summary:
        "A double-height spatial interior uniting hand-honed travertine hearths, smoked European oak joinery, and sculptural gallery daylight.",
      narrative: [
        "Occupying the top two floors of a historic Kensington mansion block, this interior commission strips away decades of ornate partitions to reveal a serene, museum-proportioned residence for a contemporary art collector.",
        "A monolithic spiral travertine staircase acts as the sculptural heart of the home, connecting the sunlit double-height living salon to a private rooftop conservatory.",
      ],
      materials: [
        "Roman Navona Travertine",
        "Smoked European Oak",
        "Hand-Troweled Lime Plaster",
        "Patina Bronze",
      ],
      highlights: [
        { label: "Location", value: "Kensington, London" },
        { label: "Floor Area", value: "485 m²" },
        { label: "Completion", value: "2026" },
        { label: "Typology", value: "Interior Architecture" },
      ],
    },
  ] as ArchitecturalProject[],
};

export function getProjectBySlug(slug: string): ArchitecturalProject | undefined {
  return studioConfig.projects.find((p) => p.slug === slug);
}
