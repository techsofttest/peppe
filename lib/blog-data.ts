export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  date: string;
  summary: string;
  image: string;
  content: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "selecting-right-teak-wood-kerala",
    title: "Selecting the Right Teak Wood for Your Home in Kerala",
    date: "July 24, 2026",
    summary:
      "A comprehensive guide on distinguishing plantation teak from Nilambur teak, checking moisture levels, and choosing the right grains for high-humidity climates.",
    image: "/works/living/living1.jpg",
    content: [
      {
        paragraphs: [
          "Kerala's coastal humidity is unforgiving on furniture. Wood that looks pristine in a showroom can warp, crack, or develop fungal stains within a single monsoon if chosen carelessly. That's why the very first conversation we have with every client begins with a single question: what wood are you planning to use?",
        ]
      },
      {
        heading: "The Nilambur vs. Plantation Distinction",
        paragraphs: [
          "Teak remains the gold standard for Kerala interiors — but not all teak is equal. The most critical distinction is between plantation-grown teak and the rarer Nilambur teak sourced from the Malappuram forests. Plantation teak, harvested in as little as 20–25 years, has wider grain spacing, higher moisture content, and a lighter natural oil content. Nilambur teak, matured over 60–80 years, carries a denser cellular structure, rich amber tones, and oils that make it nearly self-sealing against moisture.",
        ]
      },
      {
        heading: "Inspecting Grain and Sapwood",
        paragraphs: [
          "When inspecting any teak plank before purchase, run your thumbnail firmly across the grain. Nilambur teak resists the scratch; plantation teak dents more readily. Look also at the end grain: tight, close rings indicate slow growth and density. Avoid planks with pale cream sapwood along the edges — this outer layer lacks the oils that give teak its durability and should be considered waste material.",
        ]
      },
      {
        heading: "The 12% Moisture Rule",
        paragraphs: [
          "Moisture content is equally non-negotiable. Freshly cut or improperly kiln-dried teak can carry 18–22% moisture content. For interior furniture in Kerala, you want wood at 10–12% — measured with a pin-type moisture meter inserted perpendicular to the grain. Above 14%, expect movement. Above 18%, expect problems.",
        ]
      },
      {
        heading: "Engineered Cores for Bathrooms & Kitchens",
        paragraphs: [
          "For high-humidity zones like bathrooms and kitchens, we recommend pairing teak frames with marine-grade plywood cores and sealing all cut edges with epoxy primer before applying final finishes. The visible teak veneer or solid panels give you the aesthetics; the engineered core gives you the structural reliability that Kerala's climate demands.",
        ]
      },
      {
        heading: "Seasoned Yard vs. Kiln Drying",
        paragraphs: [
          "Finally, ask your carpenter about the drying method. Air-dried teak that rests in a covered yard for 12–18 months after milling is often superior to hastily kiln-dried stock, which can case-harden on the surface while leaving moisture trapped inside. At Peppe The Carpenter, we maintain our own seasoning yard and never rush timber to the workshop — because a piece of furniture built on properly dried wood is an heirloom, while one built on wet stock is a liability.",
        ]
      }
    ],
  },
  {
    id: 2,
    slug: "modern-minimalist-kitchen-layouts",
    title: "Modern Minimalist Kitchen Layouts: Function Meets Form",
    date: "July 18, 2026",
    summary:
      "Explore how space-saving cabinet hardware, integrated appliances, and clean countertop lines can maximize storage without compromising aesthetics.",
    image: "/works/kitchen/kitchen1.jpg",
    content: [
      {
        paragraphs: [
          "The modern minimalist kitchen is not about having less — it's about having exactly what you need, exactly where you need it, with nothing extraneous to interrupt the eye. Achieving that requires a discipline of planning that begins long before a single cabinet is fabricated.",
        ]
      },
      {
        heading: "Optimizing the Work Triangle",
        paragraphs: [
          "Start with the work triangle: the spatial relationship between the refrigerator, sink, and cooking range. In a minimalist layout, this triangle should be tight enough that a cook can pivot between stations without wasted movement, but open enough that a second person can work alongside without friction. We typically target a combined triangle perimeter of 4.5 to 7.5 metres for a domestic kitchen.",
        ]
      },
      {
        heading: "Invisible Cabinet Hardware",
        paragraphs: [
          "Cabinet hardware is where most minimalist kitchens succeed or fail visually. Integrated finger-pull channels routed into the underside of upper cabinet doors eliminate protruding handles entirely. For base cabinets, push-to-open soft-close mechanisms achieve the same invisibility. The result is an unbroken run of cabinetry faces that reads as a single architectural surface rather than a collection of furniture.",
        ]
      },
      {
        heading: "Ergonomics of Integrated Appliances",
        paragraphs: [
          "Appliance integration demands planning at the structural stage. A built-in oven should be set into its niche at elbow height — not knee height — to eliminate dangerous heavy-dish lifts and to maintain ergonomic consistency across the whole kitchen wall. Refrigerators integrated behind full-height cabinet panels must have adequate ventilation channels cut into the surround; skipping this detail is the fastest way to shorten a compressor's lifespan.",
        ]
      },
      {
        heading: "Slab Countertops and Waterfall Edges",
        paragraphs: [
          "Countertop material choice has outsized visual impact. Sintered stone in large-format slabs with through-matched veining creates the impression of a single continuous surface. Keep countertop thickness between 12 and 20mm for a refined look — anything thicker starts to read as heavy. Waterfall edges on kitchen islands, where the stone continues vertically to the floor, are a premium detail that anchors the island as a statement piece.",
        ]
      },
      {
        heading: "Invisible Layered Lighting",
        paragraphs: [
          "Lighting in a minimalist kitchen should be layered invisibly: LED strips recessed into the underside of upper cabinets provide task illumination without visible fixtures; a single architectural slot cut into the ceiling above the island delivers ambient light from a concealed source. The goal is light with no visible source — an effect that feels effortless but requires careful electrical and cabinetry coordination from the very beginning of the project.",
        ]
      }
    ],
  },
  {
    id: 3,
    slug: "wardrobe-ergonomics-maximizing-space",
    title: "Wardrobe Ergonomics: Maximizing Internal Space & Layouts",
    date: "July 10, 2026",
    summary:
      "A deep dive into standard sizing guidelines for custom wardrobe drawers, optimal hanger heights, and intelligent lighting installations.",
    image: "/works/bed-room/bed-room14.jpg",
    content: [
      {
        paragraphs: [
          "A wardrobe is used multiple times every day, yet most wardrobes are designed with almost no thought for the body using them. Standard flat-pack units assume a single user height and a generic collection of items. Custom wardrobes, done well, are fitted to the exact inventory of the person who will use them — and the difference in daily comfort is profound.",
        ]
      },
      {
        heading: "The Clothing Inventory Audit",
        paragraphs: [
          "Begin with a clothing audit before finalizing any internal layout. Count full-length hanging items separately from shirts and jackets. Measure the longest garment to be stored. Full-length hanging requires a minimum of 1,650mm of clear internal height; double-hanging rails for shirts and folded trousers need 900mm per tier. Getting this wrong means clothes drag on the base of the wardrobe or the second rail can't be reached comfortably.",
        ]
      },
      {
        heading: "Proportions for Drawers",
        paragraphs: [
          "Drawer proportions matter as much as quantity. Shallow drawers at 80–100mm internal height are ideal for folded undergarments and accessories. Mid-depth drawers at 150mm suit folded shirts and knitwear. Deep drawers at 200–250mm work for folded denim and loungewear. Mixing all three in a single wardrobe column creates a far more functional storage unit than a stack of identical drawers.",
        ]
      },
      {
        heading: "Side-Mounted LED Vertical Lighting",
        paragraphs: [
          "Internal lighting is transformative and still underspecified in most wardrobe projects. A single ceiling-mounted strip inside the wardrobe creates harsh shadows that make it difficult to distinguish navy from black. The correct solution is a pair of vertical LED strips mounted on both inner side walls at mid-depth, which illuminates garments from the side and eliminates shadows entirely. Magnetic sensor switches that activate when doors open add a premium feel with minimal complexity.",
        ]
      },
      {
        heading: "Angled Shoe Shelves & Ergonomics",
        paragraphs: [
          "Shoe storage ergonomics deserve particular attention. Angled shoe shelves set at 15–20 degrees display footwear better and allow more pairs per shelf than flat shelving. The lowest shoe shelf should sit no lower than 150mm above the wardrobe base to allow easy retrieval. If the client owns heeled footwear, ensure at least some shelf heights reach 180–200mm clear to accommodate them without forcing shoes to be stored on their side.",
        ]
      },
      {
        heading: "Standard vs. Accessory Wardrobe Depth",
        paragraphs: [
          "Finally, ensure that the wardrobe's internal depth matches its primary use. 600mm is the standard for hanging clothes; anything shallower forces garments against the door when it closes. But for a dedicated shoe or accessory wardrobe, 450mm is entirely adequate and can save valuable floor space in a compact bedroom — a detail that feels minor in planning but significant in lived experience.",
        ]
      }
    ],
  },
  {
    id: 4,
    slug: "role-of-lighting-in-interior-design",
    title: "The Role of Ambient and Task Lighting in Contemporary Interiors",
    date: "June 29, 2026",
    summary:
      "How to layer warm cove lighting, task spotlights, and statement chandeliers to build atmosphere and highlight custom architectural woodwork details.",
    image: "/works/living/living5.jpg",
    content: [
      {
        paragraphs: [
          "Lighting is the one element that can transform identical furniture and finishes into two completely different experiences. The same room, lit with flat overhead fluorescents versus a layered system of warm coves and task spots, will feel institutional in the first scenario and genuinely luxurious in the second. Yet lighting is consistently the last thing most homeowners budget for and the first thing they try to cut when costs rise.",
        ]
      },
      {
        heading: "Layer One: Ambient Lighting",
        paragraphs: [
          "Every interior lighting scheme should address three distinct layers. The first is ambient light — the base level of illumination that allows safe movement through a space without relying on secondary sources. In contemporary interiors, ambient light is best delivered invisibly: LED strips recessed into ceiling coves, or indirect fixtures that wash light upward onto the ceiling plane and reflect it back diffusely. The goal is an even, shadow-free base that feels natural rather than institutional.",
        ]
      },
      {
        heading: "Layer Two: Directed Task Lighting",
        paragraphs: [
          "The second layer is task lighting — targeted, stronger illumination at specific points of activity. Reading nooks need a directional source positioned to eliminate shadows cast by the reader's own body. Kitchen counters need under-cabinet strips, not just overhead spots that create shadow where hands and knives meet the cutting board. Bathroom mirrors require lighting positioned at face level on both sides, not above — overhead mirror lighting is a common mistake that creates unflattering shadows for grooming tasks.",
        ]
      },
      {
        heading: "Layer Three: Dramatic Accent Lighting",
        paragraphs: [
          "The third and most expressive layer is accent lighting: fixtures or techniques used not primarily for illumination but for visual drama. Grazing a textured stone wall with a narrow beam reveals its relief in a way that overhead ambient light completely flattens. A concealed LED strip running along the underside of a floating timber shelf creates a visual lift that makes the shelf appear weightless. These details are what distinguish a professional interior from one that merely has good furniture.",
        ]
      },
      {
        heading: "The Power of Color Temperature",
        paragraphs: [
          "Color temperature deserves more attention than it receives. Warm white at 2700K flatters skin tones and creates a relaxed, intimate atmosphere appropriate for living rooms and bedrooms. Cool white at 4000K improves concentration and colour accuracy, making it better for kitchens, bathrooms, and home offices. Mixing temperatures within a single room without intention creates visual incoherence. Use a consistent temperature per zone, and control the zones separately.",
        ]
      },
      {
        heading: "Controlling Mood with Dimming",
        paragraphs: [
          "The most overlooked aspect of a lighting scheme is dimming. A room that can only exist at full brightness has one mood. A room where every circuit can be individually dimmed to any level can adapt from bright and functional at noon to warm and intimate by evening — without moving a single piece of furniture. Budget for dimmer-compatible LED drivers from the start; retrofitting them later is significantly more expensive and disruptive.",
        ]
      }
    ],
  },
  {
    id: 5,
    slug: "maintaining-matte-finish-laminates",
    title: "How to Maintain Matte-Finish Laminates and Acrylic Kitchen Cabinetry",
    date: "June 15, 2026",
    summary:
      "Practical tips and solutions for removing oily residues, cleaning fingerprints, and protecting high-end acrylic surfaces from scratches.",
    image: "/works/kitchen/kitchen2.jpg",
    content: [
      {
        paragraphs: [
          "High-end kitchen cabinetry finishes are an investment that can look showroom-fresh for over a decade — or show their age within two years — depending entirely on maintenance habits. The two finishes that require the most specific care are matte laminates and high-gloss acrylic, and the care regimens for each are almost opposite in character.",
        ]
      },
      {
        heading: "Matte Laminate Maintenance Protocols",
        paragraphs: [
          "Matte laminates are prized for their tactile softness and their ability to suppress fingerprints visually. The open, non-reflective surface that achieves this effect is also the surface that traps grease particles if cleaned improperly. The cardinal rule for matte laminate: never use circular scrubbing motions. Always wipe in a single direction, parallel to the grain or texture of the panel. Circular motions burnish micro-grooves in the surface, creating shiny patches that are irreversible without panel replacement.",
        ]
      },
      {
        heading: "Safe Cleaning Agents for Matte Laminates",
        paragraphs: [
          "For routine matte laminate cleaning, a microfibre cloth dampened with warm water handles 90% of daily kitchen residue. For oily cooking splatter, a solution of one part white vinegar to four parts water cuts grease without leaving a film. Avoid alcohol-based cleaners, acetone, and any abrasive cream — these strip the surface coating and create glossy spots that catch light differently from the surrounding panel.",
        ]
      },
      {
        heading: "Acrylic Cabinet Maintenance: Wiping Rules",
        paragraphs: [
          "Acrylic kitchen fronts operate under entirely different rules. Their mirror-like gloss is achieved through a surface that is fundamentally softer than laminate. The single most important acrylic maintenance rule: never use a dry cloth. A dry wipe across an acrylic surface drags dust particles and creates microscopic scratches that accumulate into a visible haze within months. Always use a damp microfibre or a specialist acrylic cleaning spray that carries a lubricating agent.",
        ]
      },
      {
        heading: "Polishing Micro-Scratches on Acrylic",
        paragraphs: [
          "For acrylic panels that have already developed light surface scratches, a plastic polish compound applied with a soft foam applicator can restore clarity. Work in straight strokes rather than circles, use minimal pressure, and buff off with a clean dry cloth. Deep scratches — those you can catch a fingernail in — cannot be polished out at home and require professional re-finishing or panel replacement.",
        ]
      },
      {
        heading: "The Exhaust Fan: First Line of Defense",
        paragraphs: [
          "One maintenance habit that protects both finishes equally: ensure the kitchen exhaust fan is activated at the beginning of every cooking session, not after the pan is already smoking. Grease particles suspended in cooking air that settle on cabinet faces are significantly harder to remove than fresh spatters on the cooktop itself. The exhaust fan is the most effective maintenance tool in the kitchen — and the most consistently neglected one.",
        ]
      }
    ],
  },
  {
    id: 6,
    slug: "crafting-modular-vanities-moisture-resistant",
    title: "Crafting Modular Washroom Vanities Using Moisture-Resistant Boards",
    date: "June 02, 2026",
    summary:
      "Why we recommend using high-density fiberboard (HDF) and PVC multi-wood bases for under-sink cabinets to protect against water damage.",
    image: "/works/wash/wash2.jpg",
    content: [
      {
        paragraphs: [
          "The bathroom vanity is the most moisture-stressed piece of furniture in any home. It lives in a permanently humid microclimate, is routinely splashed during use, and sits directly above plumbing that occasionally leaks. Yet it is also the piece of furniture most clients want to look beautiful and feel premium. Getting this balance right requires choosing substrate materials with more deliberation than any other interior element.",
        ]
      },
      {
        heading: "The Core Problem of Standard MDF in Bathrooms",
        paragraphs: [
          "Standard MDF — the substrate used in most budget and mid-range vanities — begins absorbing moisture from cut edges within days of installation in a bathroom environment. Over 12–18 months, the base of an MDF vanity cabinet in direct contact with a tiled floor will swell, delaminate, and eventually disintegrate. We stopped using standard MDF for bathroom substrates entirely over five years ago, and we have never had a client call us about a failing vanity since.",
        ]
      },
      {
        heading: "Moisture-Resistant HDF (Green Core)",
        paragraphs: [
          "Our primary substrate recommendation for vanity carcasses is moisture-resistant HDF (High Density Fiberboard), which carries a green-tinted core that indicates factory-applied moisture inhibitors. It is denser than standard MDF, machines cleanly, and holds edge-banding reliably — critical for achieving the refined look clients expect. All cut edges are additionally sealed with two coats of epoxy primer before assembly, creating a belt-and-sweaters approach to moisture exclusion.",
        ]
      },
      {
        heading: "PVC Multi-Wood Board for Wet Zones",
        paragraphs: [
          "For the most exposed zones — the under-sink cabinet interior, the plinth at floor level, and any panel that may experience direct water contact — we specify PVC multi-wood board. This is a cellular PVC composite that looks and machines like wood but is dimensionally stable in complete immersion. It cannot swell, warp, or delaminate. The tradeoff is slightly less rigidity than HDF, which we compensate for with more frequent internal shelf pins and a stronger back panel.",
        ]
      },
      {
        heading: "Concealed Stainless Hardware Selection",
        paragraphs: [
          "Hardware selection is equally critical. Standard steel drawer runners corrode in bathroom humidity within a year, causing stiff operation and eventually failure. We specify full-extension soft-close runners in stainless steel or fully electroplated zinc alloy, selected specifically for bathroom use. Hinges for vanity doors should be full-wrap concealed hinges with a rust-resistant coating — exposed butterfly hinges, regardless of their finish, are a liability in wet environments.",
        ]
      },
      {
        heading: "The Raised Plinth Design",
        paragraphs: [
          "Finally, the plinth design of the vanity determines its longevity as much as any material choice. A vanity that sits flush to the floor traps water and cleaning detergent underneath the carcass. We design all our vanities with a raised plinth of 80–100mm, allowing a mop or cloth to reach beneath, ensuring that water never pools under the cabinet. It is a detail that adds no visual drama but adds years to the life of the piece — which is precisely the kind of detail that defines the difference between furniture built to sell and furniture built to last.",
        ]
      }
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
