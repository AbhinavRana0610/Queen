// ─────────────────────────────────────────────────────────────
// Quintessence Atelier — Central Data Source
// All portfolio projects, services, and site-wide configuration.
// To add a project: add an entry to the `projects` array below.
// To reorder: change the `displayOrder` value.
// To remove: delete the entry from the array.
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

export interface Service {
  number: string;
  title: string;
  description: string;
  shortDescription?: string;
  image?: string;
  insetDetail?: string;
  slug: string;
}

// ─────────────────────────────────────────────────────────────
// Site Configuration
// ─────────────────────────────────────────────────────────────
export const siteConfig = {
  name: 'Quintessence Atelier',
  tagline: 'Interior Design Studio',
  description:
    'Quintessence Atelier is an interior design studio creating thoughtful, refined spaces that balance beauty with purposeful living.',
  phone: '+91 9654042979',
  email: 'quintessence.info18@gmail.com',
  behance: 'https://www.behance.net/radhikakushwah',
  whatsapp: 'https://wa.me/919654042979',
  /** Set this to the production domain when known */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://quintessenceatelier.com',
  /** Google Analytics measurement ID */
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
} as const;

// ─────────────────────────────────────────────────────────────
// Portfolio Projects
// NOTE: These are placeholder projects using generated imagery.
// Replace with actual client project data before launch.
// ─────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    slug: 'serene-living-room',
    title: 'Serene Living Room',
    category: 'Residential',
    status: 'completed',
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
    title: 'Artisan Kitchen',
    category: 'Residential',
    status: 'completed',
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
    title: 'Intimate Dining Room',
    category: 'Residential',
    status: 'completed',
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
    title: 'Home Office Retreat',
    category: 'Residential',
    status: 'ongoing',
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
    featured: false,
    displayOrder: 5,
  },
  {
    slug: 'spa-bathroom',
    title: 'Spa Bathroom',
    category: 'Residential',
    status: 'completed',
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
    title: 'Boutique Retail Space',
    category: 'Commercial',
    status: 'completed',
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
    displayOrder: 5,
  },
];

// ─────────────────────────────────────────────────────────────
// Services
// NOTE: These are proposed service categories pending client
// confirmation. Update descriptions before launch.
// ─────────────────────────────────────────────────────────────
export const services: Service[] = [
  {
    number: '01',
    title: 'Interior Design',
    description:
      'Complete interior design solutions from concept to completion — spatial planning, material selection, custom furnishings, and art curation brought together with a cohesive design vision.',
    shortDescription:
      'A cohesive vision, down to the details.',
    image: '/images/service-interior-design.jpg',
    insetDetail: '/images/service-material-palette.jpg',
    slug: 'interior-design',
  },
  {
    number: '02',
    title: 'Space Planning',
    description:
      'Strategic spatial analysis and layout design that maximises flow, function, and natural light while honouring the architectural character of each space.',
    shortDescription:
      'Strategic spatial flow, layout optimization, and architectural harmony.',
    image: '/images/service-space-planning.jpg',
    insetDetail: '/images/detail-travertine-table.jpg',
    slug: 'space-planning',
  },
  {
    number: '03',
    title: 'Residential Interiors',
    description:
      'Bespoke residential design tailored to the rhythms of daily life — creating homes that feel considered, comfortable, and unmistakably personal.',
    shortDescription:
      'Bespoke living environments tailored to personal daily rhythms and refined comfort.',
    image: '/images/project-bedroom.jpg',
    insetDetail: '/images/service-material-palette.jpg',
    slug: 'residential-interiors',
  },
  {
    number: '04',
    title: 'Commercial Interiors',
    description:
      'Thoughtful commercial environments that strengthen brand identity and enhance the experience for both clients and teams within the space.',
    shortDescription:
      'Immersive commercial venues and boutique retail spaces that elevate presence.',
    image: '/images/project-commercial.jpg',
    insetDetail: '/images/project-dining.jpg',
    slug: 'commercial-interiors',
  },
  {
    number: '05',
    title: 'Design Consultation',
    description:
      'Expert guidance on materials, colour, layout, and styling — ideal for those seeking professional direction on specific aspects of their project.',
    shortDescription:
      'Expert guidance on material palettes, architectural joinery, and lighting schemes.',
    image: '/images/service-material-palette.jpg',
    insetDetail: '/images/service-material-palette.jpg',
    slug: 'design-consultation',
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
    description: 'We begin by listening — understanding your lifestyle, aspirations, and the unique character of your space.',
    shortDescription: 'Your lifestyle, aspirations and space.',
    image: '/images/process-step-1-new.jpg',
  },
  {
    number: '02',
    title: 'Define',
    description: 'Together, we shape a clear design direction — refining the brief, establishing priorities, and setting the creative framework.',
    shortDescription: 'The brief, priorities and creative direction.',
    image: '/images/process-step-2-new.jpg',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Our team develops detailed design concepts — spatial layouts, material palettes, lighting schemes, and bespoke furnishing proposals.',
    shortDescription: 'Layouts, materials and lighting.',
    image: '/images/process-step-3-new.jpg',
  },
  {
    number: '04',
    title: 'Refine',
    description: 'Every detail is reviewed and perfected — from joinery profiles to textile selections — ensuring the final space feels precisely right.',
    shortDescription: 'Every detail, thoughtfully resolved.',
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
