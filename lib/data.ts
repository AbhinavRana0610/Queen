// ─────────────────────────────────────────────────────────────
// Quintessence Atelier — Central Data Source
// Interior design and 3D visualisation studio.
// Tagline: Spaces. Interiors. Craft.
// ─────────────────────────────────────────────────────────────

export type ProjectStatus = 'completed' | 'ongoing' | 'concept';

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  statusLabel?: string;
  location?: string;
  year?: string;
  coverImage: string;
  coverAlt: string;
  gallery: ProjectImage[];
  description: string;
  subtitle?: string;
  detailImage?: string;
  /** Extended description shown on the project detail page */
  longDescription?: string;
  featured: boolean;
  displayOrder: number;
}

export interface ServiceProcessStep {
  title: string;
  desc: string;
}

export interface Service {
  number: string;
  title: string;
  shortTitle: string;
  primaryKeyword?: string;
  supportingKeyword?: string;
  isPair?: boolean;
  description: string;
  shortDescription?: string;
  longDescription?: string;
  idealFor?: string;
  image?: string;
  insetDetail?: string;
  slug: string;
  featured?: boolean;
  scope?: string[];
  deliverables?: string[];
  processSteps?: ServiceProcessStep[];
  forFirms?: boolean;
}

// ─────────────────────────────────────────────────────────────
// Site Configuration
// ─────────────────────────────────────────────────────────────
export const siteConfig = {
  name: 'Quintessence Atelier',
  tagline: 'Spaces. Interiors. Craft.',
  description:
    'Quintessence Atelier is an interior design studio focused on creating thoughtfully designed, functional and aesthetically refined spaces. We work across interior design and 3D visualisation, helping clients and design firms translate ideas into well-planned, visually compelling spaces.',
  approach:
    'Our approach combines creativity, functionality, material exploration and attention to detail to create designs that feel timeless and personal.',
  phone: '+91 9654042979',
  phoneRaw: '9654042979',
  email: 'quintessence.info18@gmail.com',
  behance: 'https://www.behance.net/radhikakushwah',
  behanceDisplay: 'behance.net/radhikakushwah',
  instagram: 'https://www.instagram.com/quintessence_atelier?vrfl=MXB1dmw1YTAzeHNzeA%3D%3D&utm_source=qr',
  instagramDisplay: 'instagram.com/quintessence_atelier',
  whatsapp: 'https://wa.me/919654042979',
  address: 'Studio Consultations • Delhi NCR, India (Available by Appointment)',
  /** Set this to the production domain when known */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://quintessenceatelier.com',
  /** Google Analytics measurement ID */
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
} as const;

// ─────────────────────────────────────────────────────────────
// Founder & Team Details
// ─────────────────────────────────────────────────────────────
export const founder = {
  name: 'Radhika k Rawat',
  role: 'Founder & Principal Designer',
  image: '/founder-img.png',
  profile:
    'Interior Designer and Principal Designer at Quintessence Atelier, with experience in interior design, spatial planning, furniture design and 3D visualisation.',
  bio:
    'Radhika k Rawat leads Quintessence Atelier with a deep conviction that great design lies in the harmonious balance of aesthetics, function, and fine craft. With specialized expertise spanning spatial planning, custom furniture detailing, and photorealistic 3D visualisation, she works closely with private clients, architectural practices, and design firms to shape enduring, personal spaces.',
  behance: 'https://www.behance.net/radhikakushwah',
  instagram: 'https://www.instagram.com/quintessence_atelier?vrfl=MXB1dmw1YTAzeHNzeA%3D%3D&utm_source=qr',
  studioModel:
    'The studio currently operates with a flexible, project-based approach, collaborating with specialized craftspeople, artisans, and architectural consultants as required for each unique commission.',
} as const;

// ─────────────────────────────────────────────────────────────
// Studio Philosophy & Beliefs
// ─────────────────────────────────────────────────────────────
export const studioBeliefs = {
  foundation:
    'Quintessence Atelier was founded with the belief that great design lies in the balance between aesthetics, functionality and craftsmanship.',
  philosophy:
    'We approach every space as an opportunity to create something meaningful, where materials, proportions, lighting and details come together to form a cohesive experience.',
  vision:
    'Our vision is to create thoughtfully designed spaces that reflect the people who inhabit them while maintaining a strong sense of purpose, character and timeless appeal.',
  mission:
    'Our mission is to deliver creative, detail-oriented and functional design solutions through a collaborative and personalised approach.',
  approach:
    'Our approach combines creativity, functionality, material exploration and attention to detail to create designs that feel timeless and personal.',
  turnkeyNote:
    'Execution and turnkey services can be discussed based on the project scope and requirements.',
} as const;

// ─────────────────────────────────────────────────────────────
// 10 Core Services Offered
// ─────────────────────────────────────────────────────────────
export const services: Service[] = [
  {
    number: '01',
    title: 'Residential Interior Design',
    shortTitle: 'Residential Interior Design',
    primaryKeyword: 'Residential Interior Designer',
    supportingKeyword: 'Bespoke Living Environments & Private Residence Architecture',
    isPair: false,
    description:
      'Complete residential interior design solutions tailored to the rhythms of daily living — encompassing spatial planning, material selection, bespoke furnishings, and art curation brought together with a cohesive, enduring design vision.',
    shortDescription:
      'Personalised interiors shaped around individual lifestyles, comfort, and everyday routines.',
    longDescription:
      'Our residential practice is rooted in creating deeply personal sanctuaries that celebrate the harmony between architectural proportion and tactile material warmth. Every residence is tailored around your daily routines, natural daylight trajectories, and intimate moments of gathering.',
    idealFor:
      'Private homeowners, luxury penthouses, duplex residences, and bespoke family villas looking for cohesive, timeless spaces.',
    image: '/images/service-interior-design.jpg',
    insetDetail: '/images/service-material-palette.jpg',
    slug: 'residential-interior-design',
    featured: true,
    scope: ['Private Residences', 'Luxury Penthouses', 'Bespoke Apartments', 'Villas & Holiday Homes'],
    deliverables: [
      'Complete spatial layout & zoning plans',
      'Custom architectural millwork & cabinetry designs',
      'Material palettes, stone specifications & finish schedules',
      'Layered ambient, task, and accent lighting layouts',
      'Curated furniture, bespoke rugs & window drapery curation',
      'Full design documentation & site contractor coordination',
    ],
    processSteps: [
      { title: 'Discovery & Spatial Brief', desc: 'Understanding your living patterns, aesthetic aspirations, family requirements, and site architecture.' },
      { title: 'Concept Direction & 3D Previews', desc: 'Translating early ideas into tactile moodboards, spatial layouts, and photorealistic 3D visualisations.' },
      { title: 'Technical Detailing & Specifications', desc: 'Developing comprehensive working drawings, joinery details, and exact material procurement schedules.' },
      { title: 'Site Coordination & Final Styling', desc: 'Collaborating on-site with contractors, managing finish alignment, and curating the final art and decor layers.' },
    ],
  },
  {
    number: '02',
    title: 'Commercial Interior Design',
    shortTitle: 'Commercial Interior Design',
    primaryKeyword: 'Commercial Interior Designers',
    supportingKeyword: 'Boutique Workspaces & Brand-Aligned Commercial Venues',
    isPair: false,
    description:
      'Thoughtful commercial environments that strengthen brand identity, elevate customer experience, and enhance day-to-day workplace flow for teams and clients alike.',
    shortDescription:
      "Purposeful commercial environments that express a brand's character and support the people who use them.",
    longDescription:
      'Commercial spaces must seamlessly embody brand identity while establishing fluid functional flow for customers, guests, and operational teams. We design immersive environments that leave an unforgettable first impression and foster meaningful human interaction.',
    idealFor:
      'Boutique retail brands, creative studios, modern hospitality spaces, and executive workplace venues seeking distinct aesthetic presence.',
    image: '/images/project-commercial.jpg',
    insetDetail: '/images/project-dining.jpg',
    slug: 'commercial-interior-design',
    featured: true,
    scope: ['Boutique Retail', 'Creative Studios', 'Hospitality & Dining', 'Executive Workspaces'],
    deliverables: [
      'Brand-aligned concept direction & spatial narratives',
      'Customer journey mapping & circulation optimization',
      'Sculptural reception desks & bespoke retail display systems',
      'High-traffic durable material & finish specifications',
      'Commercial lighting schemes & acoustic integration',
      'Comprehensive architectural working drawings for vendors',
    ],
    processSteps: [
      { title: 'Brand Alignment & Flow Analysis', desc: 'Analyzing brand values, operational dynamics, customer touchpoints, and spatial requirements.' },
      { title: 'Experiential Zoning & 3D Renders', desc: 'Drafting customer journey circulation paths and photorealistic renders of feature moments.' },
      { title: 'Commercial Specifications', desc: 'Selecting certified durable finishes, architectural joinery, and specialized retail lighting.' },
      { title: 'Turnkey Handover & Fit-Out Oversight', desc: 'Directing contractor installations and styling the space for operational readiness.' },
    ],
  },
  {
    number: '03',
    title: 'Space Planning and Layout Design',
    shortTitle: 'Space Planning and Layout Design',
    primaryKeyword: 'Space Planning Services',
    supportingKeyword: 'Space Layout Design Services',
    isPair: true,
    description:
      'Strategic spatial analysis, circulation ergonomics, and layout design that maximises flow, functionality, and natural daylight while honouring the architectural character of every room.',
    shortDescription:
      'Thoughtful layouts that consider movement, functionality, proportion, and available space.',
    longDescription:
      'Space planning is the architectural foundation of exceptional interior design. We analyze structural boundaries, daylight angles, sightlines, and human movement to establish layouts that maximize spatial breathing room and intuitive functionality.',
    idealFor:
      'New construction builds, bare-shell properties, and floorplan renovations where optimizing flow and volume is paramount.',
    image: '/images/service-space-planning.jpg',
    insetDetail: '/images/detail-travertine-table.jpg',
    slug: 'space-planning-layout-design',
    featured: true,
    scope: ['Functional Zoning', 'Circulation & Flow Analysis', 'Ergonomic Space Optimisation', 'Furniture Layouts'],
    deliverables: [
      'Multiple spatial layout options & zoning schemes',
      'Ergonomic circulation & clearance pathway mapping',
      'Structural wall partition and opening recommendations',
      'Optimal furniture orientation & focal point alignment',
      'Electrical point positioning & daylight harvesting plans',
    ],
    processSteps: [
      { title: 'Architectural Survey & Measure', desc: 'Precise dimensioning, reviewing structural columns, services, and fenestrations.' },
      { title: 'Zoning & Circulation Studies', desc: 'Testing multiple spatial configurations to find the optimal flow and volumetric balance.' },
      { title: 'Final CAD Layout Approval', desc: 'Delivering millimeter-accurate dimensioned CAD layout drawings ready for execution.' },
    ],
  },
  {
    number: '04',
    title: 'Concept Development and Design Consultation',
    shortTitle: 'Concept Development and Design Consultation',
    primaryKeyword: 'Concept Design Consultation',
    supportingKeyword: 'Concept Development Services',
    isPair: true,
    description:
      'Early-stage creative discovery, mood curation, thematic direction, and design consultation — ideal for clients and developers seeking clear aesthetic clarity and professional direction.',
    shortDescription:
      'Creative direction, mood palettes, and strategic design advisory.',
    longDescription:
      'Early-stage concept development clarifies creative vision, avoids costly aesthetic missteps, and sets the tone for your entire project. Through focused consultative workshops, we formulate bespoke mood directions, cohesive color stories, and spatial frameworks.',
    idealFor:
      'Clients, developers, and homeowners seeking professional aesthetic clarity, direction, and feasibility before committing to full build.',
    image: '/images/studio-about.jpg',
    insetDetail: '/images/service-material-palette.jpg',
    slug: 'concept-development-design-consultation',
    featured: false,
    scope: ['Mood & Theme Boards', 'Design Direction Workshops', 'Aesthetic Consultation', 'Spatial Feasibility'],
    deliverables: [
      'Curated moodboards & visual narrative presentations',
      'Custom color stories & tactile material harmonies',
      'Architectural inspiration guidelines & stylistic guardrails',
      'Preliminary layout sketches & spatial guidance',
      'Actionable design consultation roadmap',
    ],
    processSteps: [
      { title: 'In-Depth Creative Briefing', desc: 'Exploring your personal preferences, art inspirations, and emotional expectations for the space.' },
      { title: 'Mood curation & Material Dialogues', desc: 'Assembling curated imagery, color swatches, and physical material combinations.' },
      { title: 'Design Advisory Delivery', desc: 'A structured design deck providing a clear blueprint for your interior journey.' },
    ],
  },
  {
    number: '05',
    title: '3D Interior Visualisation and Rendering',
    shortTitle: '3D Interior Visualisation and Rendering',
    primaryKeyword: '3D Interior Visualization Services',
    supportingKeyword: '3D Interior Rendering Services',
    isPair: true,
    description:
      'Photorealistic 3D interior renders and CGI for private clients, architectural studios, and design firms — helping visualize proportions, lighting, and materiality with absolute fidelity before execution begins.',
    shortDescription:
      'Visual representations that communicate the relationship between space, materials, furniture, and lighting.',
    longDescription:
      'Our high-calibre 3D visualisation studio translates 2D drawings, CAD layouts, and conceptual sketches into hyper-realistic CGI representations. We accurately simulate physical lighting behavior, diurnal sunlight conditions, and authentic surface textures with meticulous accuracy.',
    idealFor:
      'Private homeowners, architecture studios, interior design firms, real estate developers, and custom furniture makers.',
    image: '/images/hero-living-room-exact.jpg',
    insetDetail: '/images/project-office.jpg',
    slug: '3d-interior-visualisation-rendering',
    featured: true,
    forFirms: true,
    scope: ['3D Visualisation for Design Firms', 'Photorealistic Lighting Simulations', 'Material & Texture Studies', '360° Concept Previews'],
    deliverables: [
      'Ultra high-resolution photorealistic 3D interior renderings',
      'Daylight & atmospheric evening illumination simulations',
      'Texture & material sample mapping with physical fidelity',
      '360° panoramic views & virtual walkthrough previews',
      'B2B rendering support for architectural pitches & presentations',
    ],
    processSteps: [
      { title: 'CAD & Specification Intake', desc: 'Importing architectural plans, elevations, material references, and lighting requirements.' },
      { title: '3D Geometry & Camera Setup', desc: 'Modeling architectural details, bespoke joinery, and setting high-impact camera angles.' },
      { title: 'Material Texturing & Raytraced Lighting', desc: 'Applying real-world shader textures and physical raytraced global illumination.' },
      { title: 'High-Res Production & Client Delivery', desc: 'Final render polish, color calibration, and delivery in 4K resolution.' },
    ],
  },
  {
    number: '06',
    title: 'Furniture Design and Custom Furniture Detailing',
    shortTitle: 'Furniture Design and Custom Furniture Detailing',
    primaryKeyword: 'Furniture Detailing Services',
    supportingKeyword: 'Custom Furniture Designer',
    isPair: true,
    description:
      'Custom furniture design crafted to exact spatial proportions. From sculptural stone tables to custom fluted headboards, bespoke cabinetry, and tailored upholstery detailed with precision millwork drawings.',
    shortDescription:
      'Furniture concepts and built-in elements developed in response to the proportions and character of an interior.',
    longDescription:
      'Mass-manufactured furniture rarely fits bespoke room proportions perfectly. Quintessence Atelier designs individual furniture pieces and built-in architectural joinery tailored to the millimeter — from fluted headboards and sculptural stone coffee tables to walk-in dressing suites.',
    idealFor:
      'Clients requiring bespoke, sculptural furniture pieces precisely fitted to room proportions where off-the-shelf items fall short.',
    image: '/images/detail-travertine-table.jpg',
    insetDetail: '/images/service-interior-design.jpg',
    slug: 'furniture-design-custom-detailing',
    featured: true,
    scope: ['Custom Joinery & Millwork', 'Sculptural Tables & Seating', 'Fluted & Acoustic Detailing', 'Bespoke Hardware'],
    deliverables: [
      'Detailed 2D CAD fabrication & joinery section drawings',
      'Material & hardware specifications (timbers, stone, metals)',
      'Ergonomic profiling & cushion density recommendations',
      'Custom joinery integration with room architecture',
      'Vendor coordination with skilled carpenters & stonemasons',
    ],
    processSteps: [
      { title: 'Proportion & Ergonomic Study', desc: 'Determining exact scale, height, and visual weight suited to the surrounding space.' },
      { title: 'Material & Joinery Section Detailing', desc: 'Drafting internal joinery, drawer slides, shadowlines, and stone bevel profiles.' },
      { title: 'Workshop Prototyping & Inspection', desc: 'Reviewing physical wood grain, stone slabs, and finish samples before final build.' },
    ],
  },
  {
    number: '07',
    title: 'Ceiling, Lighting and False Ceiling Design',
    shortTitle: 'Ceiling, Lighting and False Ceiling Design',
    primaryKeyword: 'Modern False Ceiling Design Services',
    supportingKeyword: 'Ceiling and Lighting Designer',
    isPair: true,
    description:
      'Integrated architectural lighting schemes, cove detailing, and false ceiling profiles that sculpt ambient, task, and accent lighting for balanced warmth and spatial depth.',
    shortDescription:
      'Atmospheric illumination layers and sculptural ceiling architecture.',
    longDescription:
      'Lighting transforms emotional response to a space. We design holistic, multi-tiered illumination schemes that orchestrate ambient ceiling coves, functional task lights, and sculptural focal luminaires into a harmonious symphony of warm light.',
    idealFor:
      'Spaces seeking balanced, glare-free illumination, atmospheric depth, and sculptural ceiling geometry.',
    image: '/images/project-dining.jpg',
    insetDetail: '/images/hero-living-room.jpg',
    slug: 'ceiling-lighting-false-ceiling-design',
    featured: false,
    scope: ['Layered Lighting Plans', 'False Ceiling Profiles', 'Cove & Ambient Detailing', 'Fixture Selection'],
    deliverables: [
      'Architectural false ceiling profiles & drop sections',
      'Cove, magnetic track, and recessed fixture layout drawings',
      'Circuits, dimming zones & lighting control schematics',
      'Lux level calculation & color temperature (Kelvin) planning',
      'Curated decorative chandelier & pendant fixture selections',
    ],
    processSteps: [
      { title: 'Natural Daylight & Volume Assessment', desc: 'Mapping sun trajectories and identifying natural architectural illumination zones.' },
      { title: 'Ceiling Geometry & Section Drafting', desc: 'Designing stepped coves, flush recesses, and concealed LED channel profiles.' },
      { title: 'Fixture Scheduling & Switch Coordination', desc: 'Specifying beam angles, color rendering indexes (CRI 90+), and switching circuits.' },
    ],
  },
  {
    number: '08',
    title: 'Material, Finish and Colour Selection',
    shortTitle: 'Material, Finish and Colour Selection',
    primaryKeyword: 'Interior Colour and Material Consultation',
    supportingKeyword: 'Interior Design Documentation Services',
    isPair: true,
    description:
      'Curated palettes of natural stone, honest timber, woven textiles, and refined paints that celebrate tactile authenticity and age gracefully over time.',
    shortDescription:
      'Curated palettes of natural stones, honest timbers, and tactile textiles.',
    longDescription:
      'Every material has a voice. Our curated tactile approach unites natural stones, honest timbers, hand-applied lime plasters, woven linens, and nuanced paint shades that develop richer character with the passage of time.',
    idealFor:
      'Homeowners and firms looking for harmonious palettes that age gracefully with authentic patinas rather than superficial trends.',
    image: '/images/service-material-palette.jpg',
    insetDetail: '/images/studio-about.jpg',
    slug: 'material-finish-colour-selection',
    featured: false,
    scope: ['Stone & Marble Specifications', 'Timber Finishes & Veneers', 'Textile & Drapery Palettes', 'Curated Wall Finishes'],
    deliverables: [
      'Physical sample boards (stones, woods, textiles, metals)',
      'Full finish schedule with manufacturer & supplier codes',
      'Harmonious paint palettes & surface treatment specifications',
      'Maintenance, durability & sealing advisory',
      'Texture contrast mapping for balanced visual warmth',
    ],
    processSteps: [
      { title: 'Sensory Curation & Testing', desc: 'Selecting physical swatches under varied daylight conditions to ensure color harmony.' },
      { title: 'Performance & Longevity Evaluation', desc: 'Verifying porosity, stain resistance, and durability tailored to specific usage.' },
      { title: 'Comprehensive Procurement Schedule', desc: 'Compiling supplier contact details, square footage quantities, and code specifications.' },
    ],
  },
  {
    number: '09',
    title: 'Detailed Working Drawings and Design Documentation',
    shortTitle: 'Detailed Working Drawings and Design Documentation',
    primaryKeyword: 'Interior Design Documentation Services',
    supportingKeyword: 'Detailed Working Drawings and Technical Construction Blueprints',
    isPair: false,
    description:
      'Comprehensive architectural drawing sets including electrical layouts, plumbing schematics, joinery sections, floor tiling patterns, and complete technical specifications for seamless site execution.',
    shortDescription:
      'Precise technical drafting, joinery sections, and contractor documentation.',
    longDescription:
      'Design beauty is only realized when backed by rigorous technical documentation. Our comprehensive architectural drawing sets eliminate ambiguity on-site, reduce costly contractor errors, and ensure exact alignment with design specifications.',
    idealFor:
      'Contractors, civil teams, and project managers who require millimeter-accurate technical documentation for flawless construction.',
    image: '/images/process-approach-desk.jpg',
    insetDetail: '/images/process-step-2-new.jpg',
    slug: 'detailed-working-drawings-documentation',
    featured: false,
    scope: ['Electrical & Lighting Layouts', 'Plumbing & Sanitation Drawings', 'Detailed Millwork Sections', 'Site Construction Sets'],
    deliverables: [
      'Civil partition, demolition & wall construction plans',
      'Comprehensive electrical, power, and switch layout drawings',
      'Plumbing & sanitary fixture plumbing schematics',
      'Flooring pattern layouts & tile cutting schedules',
      'Detailed joinery, wardrobe, and kitchen fabrication drawings',
    ],
    processSteps: [
      { title: 'On-Site Verification & Benchmark Levels', desc: 'Confirming site levels, plumbing shaft entries, and structural parameters.' },
      { title: 'Multidisciplinary CAD Drafting', desc: 'Producing detailed 2D architectural drawings coordinated across electrical, plumbing, and joinery.' },
      { title: 'Good-For-Construction (GFC) Release', desc: 'Issuing complete indexed drawing binders to on-site project managers and contractors.' },
    ],
  },
  {
    number: '10',
    title: 'Interior Styling and Design Coordination',
    shortTitle: 'Interior Styling and Design Coordination',
    primaryKeyword: 'Interior Styling Services',
    supportingKeyword: 'Design Coordination & Art Curation',
    isPair: false,
    description:
      'The finishing artistic layer — sourcing art pieces, curated accessories, soft furnishings, and botanical accents, paired with on-site design coordination to ensure flawless aesthetic harmony.',
    shortDescription:
      'Final layer styling, artwork curation, and on-site coordination.',
    longDescription:
      'The final layer is what transforms an interior from an architectural shell into a warm, soul-stirring home. We curate art pieces, bespoke vessels, books, soft throws, and botanical elements, accompanied by hands-on on-site coordination to polish every vignette.',
    idealFor:
      'Completed builds needing the final layer of soul, artwork curation, tactile accessories, and site oversight.',
    image: '/images/project-kitchen.jpg',
    insetDetail: '/images/project-bathroom.jpg',
    slug: 'interior-styling-design-coordination',
    featured: false,
    scope: ['Art & Decor Sourcing', 'Soft Furnishing Coordination', 'Object & Artifact Placement', 'Site Design Oversight'],
    deliverables: [
      'Curated art, photography & sculpture sourcing',
      'Soft furnishing curation (cushions, throws, custom linens)',
      'Artisan ceramic, glass & decorative object placement',
      'Botanical styling & indoor plant vessel coordination',
      'On-site styling and handover photographic staging',
    ],
    processSteps: [
      { title: 'Styling Vision & Sourcing Strategy', desc: 'Curating artifacts, art galleries, and bespoke craft studios that fit the project spirit.' },
      { title: 'Accessory & Textile Procurement', desc: 'Hand-selecting rugs, cushions, coffee table books, tableware, and lighting accents.' },
      { title: 'On-Site Vignette Dressing', desc: 'Direct placement, composition styling, and finishing touches for handover.' },
    ],
  },
  {
    number: '11',
    title: 'Interior Execution Support',
    shortTitle: 'Interior Execution Support',
    primaryKeyword: 'Interior Execution Support',
    supportingKeyword: 'On-Site Technical Supervision & Contractor Alignment',
    isPair: false,
    description:
      'Rigorous on-site technical supervision and contractor coordination — bridging design drawings and master craftsmen to maintain uncompromising finish quality and schedule integrity.',
    shortDescription:
      'On-site technical supervision, vendor alignment, and precision build quality.',
    longDescription:
      'Execution is the crucible where design blueprints become reality. Quintessence Atelier provides detailed on-site technical supervision and multi-disciplinary contractor coordination — overseeing structural alignments, millwork fitment, electrical accuracy, and material installations at every milestone.',
    idealFor:
      'Homeowners, architectural practices, and design firms requiring hands-on technical site oversight to safeguard design fidelity and eliminate contractor deviations.',
    image: '/images/process-step-4-new.jpg',
    insetDetail: '/images/process-approach-desk.jpg',
    slug: 'interior-execution-support',
    featured: false,
    scope: ['Site Quality Audits', 'Contractor Technical Coordination', 'Material Sample Sign-Offs', 'Snagging & Defect Rectification'],
    deliverables: [
      'Comprehensive on-site technical inspection visits',
      'Vendor alignment & drawing discrepancy resolution',
      'Material benchmark approvals & joinery sample sign-offs',
      'Construction milestone verification & site progress reports',
      'Pre-handover snagging punch-lists & defect rectifications',
    ],
    processSteps: [
      { title: 'Kickoff & Contractor Alignment', desc: 'Reviewing working drawings with civil teams and establishing quality benchmarks.' },
      { title: 'Milestone Inspections', desc: 'Continuous site visits verifying framing, rough-ins, ceiling drops, and millwork fitment.' },
      { title: 'Snagging & Quality Handover', desc: 'Meticulous punch-list audit ensuring every seam, polish, and detail meets studio standards.' },
    ],
  },
  {
    number: '12',
    title: 'Turnkey Projects',
    shortTitle: 'Turnkey Projects',
    primaryKeyword: 'Turnkey Project Contractors',
    supportingKeyword: 'Comprehensive Concept-to-Handover Design & Build Management',
    isPair: false,
    description:
      'Single-window turnkey design-and-build solutions from bare shell to final handover — orchestrating spatial architecture, civil works, bespoke millwork, procurement, and styling under unified accountability.',
    shortDescription:
      'Complete concept-to-handover design, build, and fit-out management.',
    longDescription:
      'Our turnkey service delivers peace of mind through a seamless, single-window execution model. From architectural layouts and structural adjustments to custom furniture fabrication, services engineering, and final artistic staging, we oversee every facet with uncompromising craftsmanship and transparent project control.',
    idealFor:
      'Discerning clients and homeowners seeking end-to-end design and build execution without the stress of managing disparate contractors.',
    image: '/images/hero-living-room.jpg',
    insetDetail: '/images/detail-travertine-table.jpg',
    slug: 'turnkey-projects',
    featured: false,
    scope: ['Single-Point Accountability', 'Complete Design & Build', 'Procurement & Material Management', 'Ready-to-Live Handover'],
    deliverables: [
      'Full architectural, interior design & 3D visualisation set',
      'Comprehensive civil, MEP, false ceiling & flooring execution',
      'Custom joinery fabrication, finishes, and stone masonry',
      'Curated material procurement, hardware, and lighting packages',
      'Deep cleaning, art placement, and turnkey handover',
    ],
    processSteps: [
      { title: 'Scope & Budget Definition', desc: 'Formulating detailed spatial plans, precise BOQs, and agreed project timelines.' },
      { title: 'Crafted Execution & Fabrication', desc: 'Directing master craftsmen, stonemasons, and millwork workshops on-site.' },
      { title: 'Ready-to-Live Handover', desc: 'Final styling, lighting commissioning, and delivering your complete bespoke home.' },
    ],
  },
  {
    number: '13',
    title: 'Exterior Design',
    shortTitle: 'Exterior Design',
    primaryKeyword: 'Exterior Design Services',
    supportingKeyword: 'Outdoor Living Spaces, Terraces & Landscape Harmony',
    isPair: false,
    description:
      'Cohesive exterior design creating fluid indoor-outdoor harmony — extending architectural elegance across outdoor living pavilions, landscaped courtyards, terraces, and curated exterior lighting.',
    shortDescription:
      'Outdoor living spaces, terraces, courtyards, and landscape harmony.',
    longDescription:
      'Exterior design is the natural architectural extension of the interior sanctuary. We design outdoor living terraces, entry porticos, landscaped courtyards, and open-air pavilions with weather-resilient natural stone, warm timbers, and architectural illumination that celebrate the surrounding environment.',
    idealFor:
      'Luxury villas, farmhouses, residential bungalows, and penthouse terraces seeking refined indoor-outdoor spatial flow.',
    image: '/images/service-exterior-design.jpg',
    insetDetail: '/images/cta-architectural.jpg',
    slug: 'exterior-design',
    featured: false,
    scope: ['Terrace & Patio Architecture', 'Courtyard & Entry Design', 'Outdoor Lighting Schemes', 'Weather-Resilient Materiality'],
    deliverables: [
      'Outdoor spatial zoning & circulation planning',
      'Weather-resistant stone, teak, and composite material palettes',
      'Pergola, canopy, and shaded pavilion architectural designs',
      'Integrated architectural exterior illumination layouts',
      'Outdoor furniture, fire feature, and planter curation',
    ],
    processSteps: [
      { title: 'Orientation & Climate Analysis', desc: 'Evaluating sun paths, wind directions, sightlines, and architectural context.' },
      { title: 'Zoning & 3D Visualisation', desc: 'Modeling outdoor lounging, dining, and courtyard areas in photorealistic 3D.' },
      { title: 'Material Detailing & Technical Plans', desc: 'Specifying exterior grade stones, drainage slopes, and weatherproof joinery.' },
    ],
  },
  {
    number: '14',
    title: 'Facade Designing',
    shortTitle: 'Facade Designing',
    primaryKeyword: 'Facade Design Services',
    supportingKeyword: 'Architectural Building Envelopes & Exterior Elevation Cladding',
    isPair: false,
    description:
      'Sculptural architectural facade design defining identity and curb appeal — harmonizing fluted stonework, tactile louvers, contemporary fenestration, and integrated evening illumination.',
    shortDescription:
      'Architectural building envelopes, sculptural elevations, and exterior cladding.',
    longDescription:
      'A facade is a building’s primary architectural expression and emotional statement. We design contemporary, sculptural facades incorporating fluted natural stones, textured lime plasters, bronze metal louvers, and bespoke fenestration that elevate visual presence while optimizing solar shading and thermal performance.',
    idealFor:
      'Modern residential villas, boutique commercial headquarters, and architectural renovations seeking an iconic, enduring presence.',
    image: '/images/service-facade-designing.jpg',
    insetDetail: '/images/cta-architectural.jpg',
    slug: 'facade-designing',
    featured: false,
    scope: ['Architectural Elevation Design', 'Facade Cladding & Stone Finishes', 'Louver & Shading Systems', 'Facade Accent Illumination'],
    deliverables: [
      'Front, side, and rear architectural elevation drawings',
      'Photorealistic 3D facade CGI renders (day and evening lighting)',
      'Detailed cladding joinery, fixing details & material schedules',
      'Fenestration, glazing, and sun-louver dimensional drawings',
      'Architectural facade lighting integration schematics',
    ],
    processSteps: [
      { title: 'Architectural Massing & Sun Analysis', desc: 'Studying building volume, elevation proportions, and solar exposure.' },
      { title: 'Concept Facade Direction & 3D CGI', desc: 'Crafting material palettes (travertine, fluted timber, dark bronze) in 3D.' },
      { title: 'Cladding Sections & Technical Documentation', desc: 'Delivering millimeter-accurate elevation working drawings and fixing details.' },
    ],
  },
];

// Curated featured services for homepage accordion display (5 primary practices)
export const featuredServices: Service[] = services.filter((s) => s.featured);

// ─────────────────────────────────────────────────────────────
// Portfolio Projects
// Labeled appropriately as completed, ongoing, or visualisations.
// ─────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    slug: 'serene-living-room',
    title: 'Serene Living Room',
    category: 'Residential',
    status: 'completed',
    statusLabel: 'Completed Project',
    coverImage: '/images/hero-living-room-exact.jpg',
    coverAlt: 'Spacious living room with travertine fireplace, built-in shelving, travertine coffee table, and bouclé furnishings',
    gallery: [
      {
        src: '/images/hero-living-room-exact.jpg',
        alt: 'Main living area with travertine fireplace and natural daylight',
      },
      {
        src: '/images/detail-travertine-table.jpg',
        alt: 'Close-up detail of custom travertine slab coffee table with artisanal bowl',
      },
    ],
    description:
      'A warm, open-plan living space designed around natural light and organic materials, creating an atmosphere of calm sophistication.',
    subtitle: 'Warm textures. Natural light. Thoughtful details.',
    detailImage: '/images/detail-travertine-table.jpg',
    longDescription:
      'This residential living room was conceived as a retreat — a place where natural materials, considered proportions, and soft natural light converge to create a space that feels both refined and deeply comfortable. The material palette draws on warm woods, bouclé textiles, and hand-finished plaster walls.',
    featured: true,
    displayOrder: 1,
  },
  {
    slug: 'contemporary-bedroom-suite',
    title: 'Contemporary Bedroom Suite',
    category: 'Residential',
    status: 'completed',
    statusLabel: 'Completed Project',
    coverImage: '/images/project-bedroom.jpg',
    coverAlt: 'Modern bedroom with fluted wood headboard, neutral linens, and contemporary artwork',
    gallery: [
      {
        src: '/images/project-bedroom.jpg',
        alt: 'Bedroom suite with natural light and curated furnishings',
      },
    ],
    description:
      'A restful bedroom suite balancing soft textures and warm wood tones with contemporary art and curated lighting.',
    subtitle: 'Fluted timber. Soft bouclé. Restful proportions.',
    detailImage: '/images/project-bedroom.jpg',
    featured: true,
    displayOrder: 2,
  },
  {
    slug: 'artisan-kitchen',
    title: 'Artisan Kitchen & Dining',
    category: 'Residential',
    status: 'completed',
    statusLabel: 'Completed Project',
    coverImage: '/images/project-kitchen.jpg',
    coverAlt: 'Kitchen with marble island, walnut cabinetry, and brass pendant lights',
    gallery: [
      {
        src: '/images/project-kitchen.jpg',
        alt: 'Open-plan kitchen with marble waterfall island',
      },
    ],
    description:
      'A kitchen designed for both culinary artistry and everyday gathering, centred around a sculptural marble island and warm walnut cabinetry.',
    subtitle: 'Honed marble. Walnut cabinetry. Architectural flow.',
    detailImage: '/images/project-kitchen.jpg',
    featured: true,
    displayOrder: 3,
  },
  {
    slug: 'intimate-dining-room',
    title: 'Intimate Dining Sanctuary',
    category: 'Residential',
    status: 'completed',
    statusLabel: 'Completed Project',
    coverImage: '/images/project-dining.jpg',
    coverAlt: 'Dining room with statement chandelier, upholstered chairs, and evening ambiance',
    gallery: [
      {
        src: '/images/project-dining.jpg',
        alt: 'Formal dining room with warm evening lighting',
      },
    ],
    description:
      'An intimate dining room designed for evening entertaining, featuring a statement chandelier and rich material contrasts.',
    subtitle: 'Atmospheric lighting. Textured linens. Curated craft.',
    detailImage: '/images/project-dining.jpg',
    featured: true,
    displayOrder: 4,
  },
  {
    slug: 'home-office-retreat',
    title: 'Home Office & Study Retreat',
    category: '3D Visualisation',
    status: 'ongoing',
    statusLabel: 'In Progress / 3D Concept',
    coverImage: '/images/project-office.jpg',
    coverAlt: 'Home office with built-in shelving, natural wood desk, and garden views',
    gallery: [
      {
        src: '/images/project-office.jpg',
        alt: 'Modern home office with integrated storage and workspace',
      },
    ],
    description:
      'A dedicated workspace that brings together functional design and domestic warmth, with built-in joinery and views to the garden.',
    featured: true,
    displayOrder: 5,
  },
  {
    slug: 'spa-bathroom',
    title: 'Natural Stone Spa Bathroom',
    category: 'Residential',
    status: 'ongoing',
    statusLabel: 'Ongoing Project',
    coverImage: '/images/project-bathroom.jpg',
    coverAlt: 'Spa-like bathroom with freestanding tub, natural stone, and lush garden view',
    gallery: [
      {
        src: '/images/project-bathroom.jpg',
        alt: 'Bathroom with freestanding bathtub and travertine walls',
      },
    ],
    description:
      'A spa-inspired bathroom wrapped in natural travertine, designed as a daily sanctuary with a freestanding tub overlooking private gardens.',
    featured: false,
    displayOrder: 6,
  },
  {
    slug: 'boutique-retail-space',
    title: 'Boutique Retail Flagship',
    category: 'Commercial',
    status: 'completed',
    statusLabel: 'Completed Project',
    coverImage: '/images/project-commercial.jpg',
    coverAlt: 'Upscale boutique interior with marble floors, brass shelving, and curated displays',
    gallery: [
      {
        src: '/images/project-commercial.jpg',
        alt: 'Commercial retail interior with premium finishes',
      },
    ],
    description:
      'A boutique retail environment that elevates the shopping experience through considered material choices, atmospheric lighting, and flexible display systems.',
    subtitle: 'Sculptural arches. Warm terrazzo. Immersive retail.',
    detailImage: '/images/project-commercial.jpg',
    featured: true,
    displayOrder: 7,
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  shortDescription?: string;
  image: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'We begin by listening — understanding your lifestyle, aspirations, functional requirements, and the unique architectural character of your space.',
    shortDescription: 'Your lifestyle, aspirations, and spatial brief.',
    image: '/images/process-step-1-new.jpg',
  },
  {
    number: '02',
    title: 'Define',
    description: 'Together, we shape a clear creative direction — establishing spatial priorities, functional zoning, mood palettes, and project milestones.',
    shortDescription: 'The brief, priorities, and creative direction.',
    image: '/images/process-step-2-new.jpg',
  },
  {
    number: '03',
    title: 'Design & Visualise',
    description: 'We develop detailed design concepts — spatial layouts, photorealistic 3D visualisations, material selections, and custom furniture detailing.',
    shortDescription: 'Layouts, 3D renders, materials, and lighting.',
    image: '/images/process-step-3-new.jpg',
  },
  {
    number: '04',
    title: 'Refine & Document',
    description: 'Every detail is resolved with precision — from comprehensive working drawings to bespoke joinery specifications and on-site coordination.',
    shortDescription: 'Detailed drawings, joinery, and site coordination.',
    image: '/images/process-step-4-new.jpg',
  },
];

// Helper to get featured projects
export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

// Helper to get a project by slug
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

// Helper to get the next project for navigation
export function getNextProject(currentSlug: string): Project | undefined {
  const sorted = [...projects].sort((a, b) => a.displayOrder - b.displayOrder);
  const currentIndex = sorted.findIndex((p) => p.slug === currentSlug);
  if (currentIndex === -1) return undefined;
  return sorted[(currentIndex + 1) % sorted.length];
}

// Helper to get all unique categories
export function getCategories(): string[] {
  return [...new Set(projects.map((p) => p.category))];
}

// Helper to get a service by slug
export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

// Helper to get the next service for navigation
export function getNextService(currentSlug: string): Service | undefined {
  const currentIndex = services.findIndex((s) => s.slug === currentSlug);
  if (currentIndex === -1) return undefined;
  return services[(currentIndex + 1) % services.length];
}
