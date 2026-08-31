export interface NavItem {
  href: string;
  label: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface PageImage {
  src: string;
  alt: string;
}

export interface UnsplashImage {
  id: string;
  alt: string;
}

export interface ServiceTeaser {
  slug: string;
  title: string;
  blurb: string;
  intro: string;
  image: PageImage;
  badge: string;
  badgeTone: "accent" | "timber";
}

export interface HeroCta {
  href: string;
  label: string;
  variant?: "primary" | "secondary" | "timber";
}

export type TrustStepIcon = "measure" | "quote" | "handover";

export interface TrustStep {
  title: string;
  body: string;
  icon: TrustStepIcon;
}

export function unsplashUrl(id: string, width = 1600): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const siteName = "Valour Construction";

export const siteTagline = "Built with purpose, built to last";

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const quoteNavItem: NavItem = { href: "/quote", label: "Get a quote" };

export const contactDetails = {
  phone: "0415 256 025",
  email: "",
  address: "123 Placeholder Street",
  hours: "Monday to Friday, 7am – 5pm",
  area: "Sydney metro",
  instagram: "https://www.instagram.com/valour_construction",
  people: [
    {
      name: "Eugene",
      role: "Director",
      email: "",
      phone: "0415 256 025",
    },
  ],
};

export const footerContactLine = [contactDetails.phone, contactDetails.email, contactDetails.address]
  .filter(Boolean)
  .join(" · ");

export const home = {
  hero: {
    title: "A backyard you actually live in",
    blurb:
      "Decks, pergolas, and outdoor entertaining built with care — even on slopes, tight corners, and odd angles. Book a site measure and get a clear quote before anyone lifts a board.",
    image: {
      src: unsplashUrl("photo-1716904519810-349244919824", 2000),
      alt: "Timber deck with outdoor dining and a barbecue",
    },
    primaryCta: {
      href: "/quote",
      label: "Book a measure & quote",
      variant: "primary",
    } satisfies HeroCta,
    secondaryCta: {
      href: "/gallery",
      label: "View decking projects",
      variant: "secondary",
    } satisfies HeroCta,
  },
  about: {
    title: "Who we are",
    blurb:
      "Valour Construction is a Sydney-based construction and carpentry business specialising in high-quality decking, outdoor living spaces and general carpentry. We work with homeowners, builders and developers to deliver quality workmanship that is made to last.",
  },
  servicesIntro: {
    title: "What we build",
    blurb:
      "Decking, carpentry, outdoor living, and builder packages — from the first measure to a space you actually use.",
  },
  howItWorks: {
    title: "What you can count on",
    blurb:
      "A written quote before anyone lifts a board. Updates while the crew is on site. A finish you do not have to chase.",
    steps: [
      {
        title: "Site measure",
        body: "We walk the block, check levels, and talk through how you want to use the space.",
        icon: "measure",
      },
      {
        title: "Clear quote",
        body: "You get the scope, materials, and timeline in writing before work starts.",
        icon: "quote",
      },
      {
        title: "Build & handover",
        body: "The crew stays in touch. You get a finished deck, not a pile of unanswered questions.",
        icon: "handover",
      },
    ] satisfies TrustStep[],
  },
  galleryIntro: {
    title: "Outdoor work",
    blurb: "Decks, pergolas, and entertaining areas.",
  },
  cta: {
    title: "Ready to use the backyard?",
    blurb:
      "Book a measure. We’ll look at the site, talk materials, and send a quote you can actually compare.",
  },
};

export const servicesPage = {
  hero: {
    title: "Decking, carpentry, outdoor living",
    blurb:
      "Timber and composite decks, carpentry, outdoor living, and builder packages — built to last and finished on schedule.",
  },
};

export const serviceTeasers: ServiceTeaser[] = [
  {
    slug: "decking",
    title: "Decking",
    blurb:
      "Transform your outdoor space with a professionally built timber or composite deck.",
    intro:
      "Transform your outdoor space with a professionally built timber or composite deck. We work with a range of quality decking products and can help you choose the right option for your home, lifestyle, and budget.",
    badge: "Hardwood & composite",
    badgeTone: "timber",
    image: {
      src: unsplashUrl("photo-1574120583586-de8847ae992c", 1200),
      alt: "Multi-level timber deck with railing in a garden setting",
    },
  },
  {
    slug: "carpentry",
    title: "Carpentry",
    blurb:
      "From structural carpentry to custom outdoor projects and finishing work.",
    intro:
      "From structural carpentry to custom outdoor projects and finishing work, we provide reliable carpentry solutions for residential and building projects.",
    badge: "Structural & finish",
    badgeTone: "accent",
    image: {
      src: unsplashUrl("photo-1773430273016-630960da6aa7", 1200),
      alt: "Carpenter fixing timber deck boards with a nail gun",
    },
  },
  {
    slug: "outdoor-living",
    title: "Outdoor Living",
    blurb:
      "Functional, stylish outdoor areas designed around the way you live.",
    intro:
      "Create an outdoor space that you can actually enjoy. We build functional and stylish outdoor areas designed around the way you live, including decking and other outdoor construction solutions.",
    badge: "Entertaining spaces",
    badgeTone: "timber",
    image: {
      src: unsplashUrl("photo-1755816764831-2803235f0099", 1200),
      alt: "Outdoor living area with a pergola, fireplace, and kitchen",
    },
  },
  {
    slug: "builder-subcontractor-services",
    title: "Builder & Subcontractor Services",
    blurb:
      "Carpentry and decking packages for builders, contractors, and developers.",
    intro:
      "We work alongside builders, contractors, and developers to deliver quality carpentry and decking packages. We understand the importance of reliability, communication, workmanship, and completing projects on schedule.",
    badge: "Trade partners",
    badgeTone: "accent",
    image: {
      src: unsplashUrl("photo-1676802037786-3697d60497ae", 1200),
      alt: "Timber house framing on a residential building site",
    },
  },
];

export function getServiceBySlug(slug: string): ServiceTeaser | undefined {
  return serviceTeasers.find((service) => service.slug === slug);
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export const serviceHighlights: Record<string, string[]> = {
  decking: [
    "Site measure and fixed-scope quote before any work starts",
    "Hardwood, treated pine, and composite decking options",
    "Pool surrounds, multi-level decks, and tricky sites",
    "Glass balustrades, privacy screens, and integrated lighting",
    "Servicing homeowners across the Sydney metro area",
  ],
  carpentry: [
    "Structural and finishing carpentry for residential projects",
    "Custom outdoor structures, stairs, and handrails",
    "Reliable scheduling for builders and homeowners",
    "Quality materials and clean, professional handover",
    "Sydney-wide service with clear communication throughout",
  ],
  "outdoor-living": [
    "Pergolas, patios, and covered entertaining areas",
    "Outdoor kitchens, fireplaces, and integrated seating",
    "Designs tailored to how you use your backyard",
    "Timber and composite solutions to suit your budget",
    "Full project management from measure to handover",
  ],
  "builder-subcontractor-services": [
    "Decking and carpentry packages for builders and developers",
    "Reliable crews that understand site schedules",
    "Competitive pricing with clear scope documentation",
    "Quality workmanship that reflects on your project",
    "Flexible engagement for single trades or package work",
  ],
};

export const serviceFaqs: Record<string, ServiceFaq[]> = {
  decking: [
    {
      question: "Do you build timber and composite decking in Sydney?",
      answer:
        "Yes. We install hardwood, treated pine, and composite decking across the Sydney metro area. We help you choose the right product for your site, maintenance preferences, and budget.",
    },
    {
      question: "How does quoting work for a new deck?",
      answer:
        "We start with a site measure to check levels, access, and fixing points. You receive a written quote with scope, materials, and timing before any work begins.",
    },
    {
      question: "Can you build decks around pools or on sloping blocks?",
      answer:
        "Yes. Pool surrounds, multi-level decks, and sloping sites are common for us. We engineer the frame and drainage to suit the conditions on site.",
    },
  ],
  carpentry: [
    {
      question: "What carpentry work do you take on?",
      answer:
        "We handle structural carpentry, outdoor structures, stairs, handrails, privacy screens, and finishing work for residential and building projects across Sydney.",
    },
    {
      question: "Do you work with builders and homeowners?",
      answer:
        "Both. We quote directly for homeowners and provide reliable subcontractor packages for builders and developers who need decking and carpentry crews on schedule.",
    },
    {
      question: "How long does a typical carpentry job take?",
      answer:
        "Timing depends on scope and weather. After the site measure we include a realistic program in your quote so you know when work starts and finishes.",
    },
  ],
  "outdoor-living": [
    {
      question: "What outdoor living projects do you build?",
      answer:
        "Pergolas, covered patios, outdoor kitchens, fireplaces, integrated seating, and complete entertaining areas — often combined with decking and landscaping elements.",
    },
    {
      question: "Can you design an outdoor area around an existing deck?",
      answer:
        "Yes. We regularly extend or connect new structures to existing decks and patios, matching materials and levels for a cohesive finished space.",
    },
    {
      question: "Do you handle council or compliance requirements?",
      answer:
        "We advise on what may need approval based on your project and location. If engineering or certification is required, we factor that into scope and timing early.",
    },
  ],
  "builder-subcontractor-services": [
    {
      question: "Do you subcontract to builders and developers?",
      answer:
        "Yes. We provide decking and carpentry packages for builders, contractors, and developers who need dependable crews, clear communication, and work finished on program.",
    },
    {
      question: "How do trade packages get priced?",
      answer:
        "We price from plans or a site walk with your team. Quotes include labour, materials, and program assumptions so there are no surprises mid-build.",
    },
    {
      question: "What areas do you cover for builder work?",
      answer:
        "We service the greater Sydney metro. Contact us with your project location and timeline — we will confirm availability and lead times.",
    },
  ],
};

export function getServiceHighlights(slug: string): string[] {
  return serviceHighlights[slug] ?? [];
}

export function getServiceFaqs(slug: string): ServiceFaq[] {
  return serviceFaqs[slug] ?? [];
}

export const aboutPage = {
  hero: {
    title: "Sydney decking and carpentry",
    blurb:
      "Valour Construction is a Sydney-based construction and carpentry business specialising in high-quality decking, outdoor living spaces and general carpentry. We work with homeowners, builders and developers to deliver quality workmanship, reliable service and professional results. From timber and composite decking to custom outdoor projects and carpentry solutions, we take pride in attention to detail, quality materials and building projects that are made to last.",
    image: {
      src: unsplashUrl("photo-1600585154340-be6161a56a0c", 2000),
      alt: "Modern home with a covered outdoor deck and entertaining area",
    },
  },
  sections: [
    {
      title: "How the work happens",
      body: "You book a measure. We walk the site, talk through timber vs composite, and send a quote with scope and timing. On site, the crew is punctual and in contact. You are not chasing updates.",
      image: {
        src: unsplashUrl("photo-1773430267658-6d281d8bbc33", 1200),
        alt: "Timber deck frame and joists during construction",
      },
    },
    {
      title: "Who this is for",
      body: "Homeowners who want the backyard used — not a brochure photo. Repeat clients come back for the next pergola, the pool surround, or the deck the last builder would not touch.",
      image: {
        src: unsplashUrl("photo-1613544723412-b331bda01e87", 1200),
        alt: "Furnished backyard deck with dining and lounge seating",
      },
    },
  ],
};

export const galleryPage = {
  hero: {
    title: "Gallery",
    blurb:
      "Decking, pool surrounds, pergolas, and outdoor living from recent Sydney jobs.",
  },
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/brand/ValourImages/image1.webp",
    alt: "Pool deck with timber stairs, glass fencing, and a white patio cover",
  },
  {
    src: "/brand/ValourImages/Image2.webp",
    alt: "Raised timber deck with dining set and barbecue against a brick home",
  },
  {
    src: "/brand/ValourImages/Image3.webp",
    alt: "Multi-level timber deck beside an above-ground pool",
  },
  {
    src: "/brand/ValourImages/Image%204.webp",
    alt: "Grey composite deck under a metal-framed patio roof beside a pool",
  },
  {
    src: "/brand/ValourImages/Image5.webp",
    alt: "Tiered timber seating and deck steps in a backyard",
  },
  {
    src: "/brand/ValourImages/Image6.webp",
    alt: "Timber stairs and glass pool fencing with stone paving",
  },
  {
    src: "/brand/ValourImages/Image7.webp",
    alt: "Timber deck with a dark metal patio cover and ceiling fan",
  },
  {
    src: "/brand/ValourImages/Image9.webp",
    alt: "Timber pergola over a grey composite deck",
  },
  {
    src: "/brand/ValourImages/Image10.webp",
    alt: "Outdoor timber staircase with black metal balustrade",
  },
  {
    src: "/brand/ValourImages/Image11.webp",
    alt: "Grey composite pool decking with stone coping",
  },
  {
    src: "/brand/ValourImages/Imge12.webp",
    alt: "Grey composite deck surrounding a rectangular pool",
  },
  {
    src: "/brand/ValourImages/Image13.webp",
    alt: "Stone steps with decorative metal and glass balustrade",
  },
  {
    src: "/brand/ValourImages/Image14.webp",
    alt: "Light timber deck with a herringbone privacy screen",
  },
  {
    src: "/brand/ValourImages/Image15.webp",
    alt: "Timber pool decking with glass fencing and decorative screens",
  },
  {
    src: "/brand/ValourImages/Image16.webp",
    alt: "Above-ground pool with multi-level composite decking",
  },
  {
    src: "/brand/ValourImages/Image17.webp",
    alt: "Polished timber deck surrounding an oval pool",
  },
  {
    src: "/brand/ValourImages/Image18.webp",
    alt: "Wet timber pool deck with dark slat fencing",
  },
  {
    src: "/brand/ValourImages/Image19.webp",
    alt: "Timber deck and plunge pool beside a light brick home",
  },
  {
    src: "/brand/ValourImages/Image20.webp",
    alt: "Plunge pool with timber decking and planted retaining walls",
  },
];

export const galleryPreviewImages = galleryImages.slice(0, 6);

export const contactPage = {
  hero: {
    title: "Talk to the team",
    blurb:
      "Questions before a measure? Send a message. For a price, book a site visit — we quote from the block, not from a photo.",
  },
  about: {
    title: "Who you are talking to",
    body: [
      "Valour Construction is a decking and carpentry crew. You deal with the people who will measure the site, write the quote, and run the job — not a call centre and not a different face every week.",
      "Send a message for questions, timing, or a builder package. If you want a price, we come to the yard, check levels and access, and send a quote you can actually compare.",
    ],
  },
};

export const quotePage = {
  hero: {
    title: "Book a measure & quote",
    blurb:
      "Tell us about the site, the timber or composite you have in mind, and when you want to build. We’ll follow up to set the measure.",
  },
};
