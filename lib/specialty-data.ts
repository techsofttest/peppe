export interface SpecialtyProduct {
  title: string;
  desc: string;
  image: string;
}

export interface SpecialtySection {
  heading?: string;
  paragraphs: string[];
}

export interface SpecialtyData {
  slug: string;
  title: string;
  subtitle: string;
  bannerImage: string;
  leadParagraph: string;
  sections: SpecialtySection[];
  products: SpecialtyProduct[];
}

export const specialties: SpecialtyData[] = [
  {
    slug: "bespoke-furnishing",
    title: "Bespoke Furnishing",
    subtitle: "CUSTOM WORKSPACES & JOINERY",
    bannerImage: "/works/living/living2.jpg",
    leadParagraph: "Tailoring custom workspaces, residential fits, and specialized joinery designs to the exact functional specifications and material choices of our clients.",
    sections: [
      {
        heading: "A Customized Materials Approach",
        paragraphs: [
          "Bespoke furnishing is about control. Standard retail furniture forces you to compromise on dimensions, wood quality, and joinery methods. At Peppe The Carpenter, we begin by auditing your space and choosing materials specifically matching Kerala's humidity conditions.",
          "Whether you select seasoned teak, white oak, or advanced high-density fiberboards (HDF), every single element is calculated. We routing customized channels for cabling, design integrated charging outlets, and match dimensions perfectly to structural pillars.",
        ]
      },
      {
        heading: "Precision Joinery & Hardware Selection",
        paragraphs: [
          "Every drawer slide, door hinge, and support pin is selected for long-term comfort. We specify certified soft-close hardware from brands like Blum and Hettich, guaranteeing frictionless use. Our Cochin workshop combines high-precision German CNC sizing with artisanal hand-finish sandings.",
        ]
      }
    ],
    products: [
      {
        title: "Living Room Dining Table",
        desc: "Bespoke handcrafted teak dining setup engineered with expansion joints for Kerala's coastal climate.",
        image: "/works/living/living2.jpg",
      },
      {
        title: "Minimalist Kitchen Cabinetry",
        desc: "Handle-free acrylic cabinetry combined with moisture-resistant HDF cores and German soft-close runners.",
        image: "/works/kitchen/kitchen1.jpg",
      }
    ]
  },
  {
    slug: "dream-home-realization",
    title: "Dream Home Realization",
    subtitle: "END-TO-END RESIDENTIAL INTERIORS",
    bannerImage: "/works/bed-room/bed-room1.jpg",
    leadParagraph: "Bringing your custom residential concepts to life through comprehensive 3D visualization, detailed floor planning, and dedicated supervisor checkups.",
    sections: [
      {
        heading: "From Vision to Visualization",
        paragraphs: [
          "Designing a home is a deeply personal journey. Our Dream Home Realization workflow translates your raw ideas into photorealistic 3D renders within 7 working days of onboarding. This phase allows you to inspect color palettes, lighting patterns, and layout shapes before single boards are cut.",
          "Our interior design consultants sit down with you to revise details, adjustments, and dimensions, aligning the project scope perfectly with your timeline and budget requirements.",
        ]
      },
      {
        heading: "Factory to Site Management",
        paragraphs: [
          "Once designs are approved, our Cochin manufacturing plant starts production. Our project managers coordinate transport, flooring prep, and electrical markings on-site. Technicians mount and assemble the modular sections under strict supervision, delivering a completely turn-key handover.",
        ]
      }
    ],
    products: [
      {
        title: "Teak Wood Bed Frame",
        desc: "Seamless wooden bed structure featuring integrated headboard storage and hidden side charging panels.",
        image: "/works/bed-room/bed-room1.jpg",
      },
      {
        title: "Moisture-Resistant Vanity Unit",
        desc: "Floating washroom vanity carcass fabricated from cellular PVC multi-wood, completed with a seamless quartz top.",
        image: "/works/wash/wash2.jpg",
      }
    ]
  }
];

export function getSpecialtyBySlug(slug: string): SpecialtyData | undefined {
  return specialties.find((s) => s.slug === slug);
}
