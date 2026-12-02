export type DisciplineSlug = "ui-ux" | "graphic-design" | "video-editing";

export interface DisciplineInfo {
  slug: DisciplineSlug;
  href: `/work/${DisciplineSlug}`;
  title: string;
  shortDescription: string;
  archiveEyebrow: string;
  archiveSubtitle: string;
  iconKey: "uiux" | "graphic" | "video";
}

export interface ProjectItem {
  /** Unique identifier for React keys and URL anchors */
  id: string;
  /** Project title displayed on the card */
  title: string;
  /** Short category tag or project subtitle (e.g., "Mobile App • Fintech") */
  subtitle: string;
  /** Year or timeline (e.g., "2026") */
  year: string;
  /** Optional client or personal concept label */
  client?: string;
  /** Optional grouping label for archive filter tabs (e.g., "University of Ghana", "AmaliTech") */
  collection?: string;
  /** Brief overview of the work and goals */
  description: string;
  /** Key skills, tools, or deliverables used */
  tags: string[];
  /**
   * Optional thumbnail image path (place files in /public/images/projects/ and reference as "/images/projects/my-shot.jpg")
   * or an external image URL. Leave undefined while status is "coming-soon".
   */
  thumbnailUrl?: string;
  /**
   * Optional external case study or live project URL (Figma, Behance, Dribbble, live site, etc.).
   */
  caseStudyUrl?: string;
  /**
   * Optional case study breakdown shown inside the quick-preview modal.
   */
  caseStudyDetails?: {
    challenge: string;
    solution: string;
    deliverables: string[];
  };
  /**
   * Optional video URL for the Content & Video Editing archive (supports YouTube, Vimeo, or local/direct .mp4 links).
   */
  videoUrl?: string;
  /** Controls preview card aspect ratio ("landscape" | "portrait" | "square") */
  aspectRatio?: "landscape" | "portrait" | "square";
  /** Controls thumbnail crop alignment ("center" | "top") — useful for tall multi-screen UI sheets */
  imagePosition?: "center" | "top";
  /** Controls thumbnail image fit ("cover" | "contain") — useful for widescreen banners inside square grids */
  imageFit?: "cover" | "contain";
  /**
   * Switch from "coming-soon" to "published" once you add your real project media and details.
   */
  status: "published" | "coming-soon";
}

export interface ToolItem {
  id: "figma" | "photoshop" | "premiere" | "capcut";
  name: string;
  role: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export const siteProfile = {
  brandShort: "Ebenezer.",
  fullName: "Ebenezer Ato Arthur",
  greeting: "Hello There!",
  heroSubtitle:
    "A creative designer and videographer who transforms ideas into compelling visual experiences for individuals, brands, and businesses.",
  portraitSrc: "/images/ebenezer-portrait.jpg",
  portraitAlt: "Portrait of Ebenezer Ato Arthur",
  heroBadges: {
    topLeft: "UI/UX Designer",
    bottomRight: "Graphic & Video Editor",
  },
  aboutEyebrow: "About Me",
  aboutBio: [
    "My journey in design and videography comes from a passion for creativity and the desire to turn ordinary ideas into meaningful visual experiences. I enjoy combining design, storytelling, and technology to help individuals and brands communicate their stories in memorable ways.",
    "I’m looking forward to collaborating with creative teams, taking on challenging projects, and growing into a more versatile creative professional.",
  ],
  aboutTags: [
    "UI/UX Design",
    "Graphic Design",
    "Video Editing",
    "Branding",
    "Motion",
    "Prototyping",
  ],
  marqueeItems: [
    "UI/UX Design",
    "Graphic Design",
    "Video Editing",
    "Brand Identity",
    "Motion Content",
  ],
  stats: [
    { value: "4+", label: "Years of Experience" },
    { value: "25+", label: "Projects Delivered" },
    { value: "3", label: "Core Disciplines" },
  ] satisfies StatItem[],
  copyrightYear: 2026,
};

export const toolsStack: ToolItem[] = [
  {
    id: "figma",
    name: "Figma",
    role: "UI/UX & Systems",
  },
  {
    id: "photoshop",
    name: "Adobe Photoshop",
    role: "Graphics & Retouching",
  },
  {
    id: "premiere",
    name: "Adobe Premiere Pro",
    role: "Video & Color Grading",
  },
  {
    id: "capcut",
    name: "CapCut",
    role: "Reels & Short-Form",
  },
];

export const contactInfo = {
  name: "Ebenezer Ato Arthur",
  email: "arthureben268@gmail.com",
  whatsappDisplay: "+233 50 621 0268",
  whatsappUrl: "https://wa.me/233506210268",
  instagramHandle: "@kwamenaeben",
  instagramUrl: "https://instagram.com/kwamenaeben",
};

export const disciplines: DisciplineInfo[] = [
  {
    slug: "ui-ux",
    href: "/work/ui-ux",
    title: "UI/UX Design",
    shortDescription:
      "Web & mobile interfaces, wireframes, and interactive prototypes built for clarity and delight.",
    archiveEyebrow: "UI/UX Design Archive",
    archiveSubtitle:
      "User-centered web platforms, mobile applications, design systems, and clickable prototypes crafted in Figma.",
    iconKey: "uiux",
  },
  {
    slug: "graphic-design",
    href: "/work/graphic-design",
    title: "Graphic Design",
    shortDescription:
      "Brand identities, posters, flyers, and visual storytelling crafted to command attention.",
    archiveEyebrow: "Graphic Design Archive",
    archiveSubtitle:
      "Brand systems, social media visuals, event posters, typography explorations, and print-ready campaign art.",
    iconKey: "graphic",
  },
  {
    slug: "video-editing",
    href: "/work/video-editing",
    title: "Content & Video Editing",
    shortDescription:
      "Engaging reels, video edits, and visual content production paced for modern audiences.",
    archiveEyebrow: "Content & Video Archive",
    archiveSubtitle:
      "High-retention short-form reels, brand commercials, kinetic typography cuts, and color-graded storytelling.",
    iconKey: "video",
  },
];

/**
 * ============================================================================
 * UI/UX DESIGN PROJECTS (/work/ui-ux)
 * ============================================================================
 * To add a real project:
 * 1. Drop your screenshot into /public/images/projects/ (e.g. "fintech-app.jpg")
 * 2. Set thumbnailUrl: "/images/projects/fintech-app.jpg"
 * 3. Add caseStudyUrl (Figma / Behance / live link) & set status: "published"
 */
export const uiuxProjects: ProjectItem[] = [
  {
    id: "jes-customer-delivery-app",
    title: "JES — On-Demand Delivery Customer App",
    subtitle: "Mobile App • Food, Grocery & Errands",
    year: "2025",
    client: "JES Delivery",
    description:
      "Full consumer mobile experience for ordering food, groceries, pharmacy pickups, and package deliveries with local Mobile Money integration (MTN, Telecel, AirtelTigo) and live rider tracking.",
    tags: ["Figma", "Mobile UI", "High-Fidelity", "Delivery Flow"],
    thumbnailUrl: "/images/projects/uiux-jes-customer.jpg",
    aspectRatio: "landscape",
    caseStudyDetails: {
      challenge:
        "Unify five everyday delivery verticals—food, groceries, pharmacy, laundry, and parcels—into a single intuitive dark-mode app tailored for local payment habits.",
      solution:
        "Designed a high-contrast dark UI accented with energetic orange CTAs, streamlined restaurant/grocery browsing, scheduled delivery pickers, nearby rider selection, and real-time order tracking.",
      deliverables: [
        "14+ High-Fidelity Screens",
        "Onboarding & Auth Flows",
        "Mobile Money Checkout UI",
        "Live Tracking & Rewards Wallet",
      ],
    },
    status: "published",
  },
  {
    id: "jes-rider-partner-app",
    title: "JES Rider — Driver Dispatch & Earnings App",
    subtitle: "Mobile App • Logistics & Rider UX",
    year: "2025",
    client: "JES Delivery",
    description:
      "Companion rider application engineered for fast trip acceptance, multi-stop route previews, active delivery checklists, and transparent weekly earnings tracking.",
    tags: ["Figma", "Logistics UX", "Data Visualization", "Dark UI"],
    thumbnailUrl: "/images/projects/uiux-jes-rider.jpg",
    aspectRatio: "landscape",
    caseStudyDetails: {
      challenge:
        "Enable busy couriers to evaluate incoming food, grocery, pharmacy, and multi-drop orders at a glance without cognitive overload.",
      solution:
        "Created color-coded service cards showing pickup/drop-off distance, estimated fare, and instant Accept/Decline actions alongside a clean weekly bar-chart earnings dashboard.",
      deliverables: [
        "12-Screen Rider Flow",
        "Order Request & Route Cards",
        "Weekly Earnings Analytics",
        "Ride History & Settings UI",
      ],
    },
    status: "published",
  },
  {
    id: "jes-delivery-wireframe-architecture",
    title: "JES App — Wireframe & Flow Architecture",
    subtitle: "UX Architecture • 14-Screen Blueprint",
    year: "2025",
    client: "JES Delivery",
    description:
      "Mid-fidelity structural blueprint mapping out authentication, multi-destination route optimization, calendar scheduling, and payment state logic prior to visual polish.",
    tags: ["Wireframing", "Information Architecture", "User Flows", "Figma"],
    thumbnailUrl: "/images/projects/uiux-jes-wireframes.jpg",
    aspectRatio: "landscape",
    caseStudyDetails: {
      challenge:
        "Validate multi-stop routing, cashless grocery rules, and scheduling constraints early in the design process before committing to final imagery.",
      solution:
        "Built a cohesive 14-screen mid-fidelity system establishing hierarchy, form density, map placeholders, and consistent bottom navigation across every journey.",
      deliverables: [
        "End-to-End User Flow",
        "14 Mid-Fidelity Wireframes",
        "Multi-Drop Route Layout",
        "Component Spacing Spec",
      ],
    },
    status: "published",
  },
  {
    id: "win-admin-platform",
    title: "WIN Admin — Church Operations & Finance App",
    subtitle: "Mobile Platform • Role-Based Admin",
    year: "2026",
    client: "WIN Admin Platform",
    description:
      "Comprehensive mobile administration and treasury system featuring role-based onboarding (Branch Admin, Shepherds, Treasurer), OTP verification, offering/tithe logging, and financial reporting.",
    tags: ["Role-Based UX", "Fintech Forms", "Reporting UI", "Figma"],
    thumbnailUrl: "/images/projects/uiux-win-admin.jpg",
    aspectRatio: "landscape",
    imagePosition: "top",
    caseStudyDetails: {
      challenge:
        "Digitize branch-level church accounting—offerings, tithes, expenses, pledges, and HQ remittances—for non-technical staff on mobile.",
      solution:
        "Structured a 30+ screen role-driven architecture with clear KPI summary tiles (GHC), guided financial entry forms, method breakdowns (Cash, MoMo, Bank Transfer), and exportable PDF/CSV reports.",
      deliverables: [
        "34+ Mobile Admin Screens",
        "Role-Based Auth & Verification",
        "Financial Ledger & Forms",
        "Analytics & Export Flows",
      ],
    },
    status: "published",
  },
  {
    id: "laundry-service-mobile-app",
    title: "Laundry — On-Demand Wash & Dry Cleaning App",
    subtitle: "Mobile App • Service Booking",
    year: "2025",
    client: "Concept Exploration",
    description:
      "Fresh, approachable laundry booking interface covering illustrated onboarding, service category selection (Washing, Steam Press, Dry Cleaning), live order status, and garment itemization.",
    tags: ["Onboarding UX", "Service UI", "Custom Illustrations", "Mobile"],
    thumbnailUrl: "/images/projects/uiux-laundry-app.jpg",
    aspectRatio: "landscape",
    caseStudyDetails: {
      challenge:
        "Make garment-by-garment laundry pricing and scheduling feel effortless and welcoming for first-time mobile users.",
      solution:
        "Paired clean sky-blue iconography and illustrated onboarding steps with a scannable 6-tile service grid and quick quantity stepper cart.",
      deliverables: [
        "Splash & 3-Step Onboarding",
        "Auth Screens (Login & Register)",
        "Service Dashboard & Order Tracker",
        "Garment Quantity Cart Flow",
      ],
    },
    status: "published",
  },
  {
    id: "beauty-salon-booking-app",
    title: "Beauty Salon — Discovery & Appointment App",
    subtitle: "Mobile App • Lifestyle & Booking",
    year: "2025",
    client: "Concept Exploration",
    description:
      "Soft blush-toned salon discovery and booking experience featuring nearby salon cards, specialist profiles, date/time slot pickers, service filters, and appointment history.",
    tags: ["Booking UX", "Filter System", "Visual Design", "Figma"],
    thumbnailUrl: "/images/projects/uiux-beauty-salon.jpg",
    aspectRatio: "landscape",
    caseStudyDetails: {
      challenge:
        "Help clients browse nearby salons, compare stylists and treatment packages, and lock in exact appointment slots in minimal taps.",
      solution:
        "Crafted a calm pastel-pink editorial interface with category filter chips, multi-criteria price/distance filters, specialist cards, and unified Upcoming/History booking tabs.",
      deliverables: [
        "Salon Discovery Home",
        "Calendar & Time-Slot Picker",
        "Specialist & Service Menus",
        "Filter & Profile Screens",
      ],
    },
    status: "published",
  },
];

/**
 * ============================================================================
 * GRAPHIC DESIGN PROJECTS (/work/graphic-design)
 * ============================================================================
 * To add a real project:
 * 1. Save your poster/brand visual in /public/images/projects/
 * 2. Set thumbnailUrl: "/images/projects/your-poster.jpg"
 * 3. Change status to "published"
 */
export const graphicProjects: ProjectItem[] = [
  {
    id: "jes-launch-teaser-poster",
    title: "JES — Everyday Delivery Buddy Launch Poster",
    subtitle: "Product Launch Promo • JES Delivery",
    year: "2026",
    client: "JES Delivery",
    collection: "Brand & Campaigns",
    description:
      "Mobile app launch campaign poster introducing JES's five delivery verticals, waitlist callout, and App Store / Google Play badges over warm lifestyle photography.",
    tags: ["Product Launch", "App Marketing", "Photoshop", "Typography"],
    thumbnailUrl: "/images/projects/graphic-jes-launch-teaser.jpg",
    aspectRatio: "square",
    imagePosition: "top",
    caseStudyDetails: {
      challenge:
        "Communicate five delivery services, a February 2026 launch window, and store availability in one mobile-first teaser poster.",
      solution:
        "Layered dark atmospheric scrims, translucent service icon tiles, and vibrant orange directional badges matching the JES mobile UI.",
      deliverables: ["Launch Teaser Poster", "Service Icon Strip", "Waitlist CTA"],
    },
    status: "published",
  },
  {
    id: "ug-national-service-call",
    title: "Call for National Service Personnel 2026/2027",
    subtitle: "Recruitment Flyer • University of Ghana",
    year: "2026",
    client: "UG Careers & Counselling Directorate",
    collection: "University of Ghana",
    description:
      "Navy-and-gold curved recruitment graphic listing eligible disciplines, application instructions, and a scannable registration QR badge.",
    tags: ["Recruitment Flyer", "Corporate Layout", "QR Badge", "UGCCD"],
    thumbnailUrl: "/images/projects/graphic-ug-national-service.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "amalitech-frontend-bootcamp",
    title: "Frontend Developer Bootcamp Campaign",
    subtitle: "Recruitment Flyer • AmaliTech",
    year: "2025",
    client: "AmaliTech",
    collection: "AmaliTech",
    description:
      "Social recruitment graphic for AmaliTech's 6-month Frontend Developer track in Ghana and Rwanda, balancing clear eligibility bullet points with a bold diagonal brand sweep.",
    tags: ["Social Campaign", "Photoshop", "Typography", "AmaliTech"],
    thumbnailUrl: "/images/projects/graphic-amalitech-frontend.jpg",
    aspectRatio: "square",
    caseStudyDetails: {
      challenge:
        "Present program benefits, technical requirements, and application URL cleanly inside a single Instagram square slide.",
      solution:
        "Used a dark gradient scrim over real studio photography paired with AmaliTech's signature orange curve and crisp typographic hierarchy.",
      deliverables: ["1:1 Social Flyer", "Eligibility Layout", "CTA Strip"],
    },
    status: "published",
  },
  {
    id: "ug-career-day-brochure",
    title: "UG Career Day 2026 — Official Event Brochure",
    subtitle: "Editorial Brochure & Event Kit • University of Ghana",
    year: "2026",
    client: "UG Careers & Counselling Directorate",
    collection: "University of Ghana",
    description:
      "Multi-page print and digital brochure featuring directorate overview, program schedule, office directory, speaker profiles, and corporate sponsor/partner spreads.",
    tags: ["Editorial Design", "Brochure Layout", "Print Ready", "Event Kit"],
    thumbnailUrl: "/images/projects/graphic-ug-career-day-brochure.jpg",
    aspectRatio: "square",
    imagePosition: "top",
    caseStudyDetails: {
      challenge:
        "Organize schedules, campus office contacts, speaker bios, and 20+ sponsor logos into a cohesive, readable Career Day booklet.",
      solution:
        "Built a structured multi-grid editorial system anchored in University of Ghana navy and gold with clear visual breaks per spread.",
      deliverables: [
        "Multi-Page Print Brochure",
        "Speaker & Program Spreads",
        "Sponsor & Partner Wall",
      ],
    },
    status: "published",
  },
  {
    id: "win-friday-service-lizalex",
    title: "Friday Night Service (Lizalex) — Textured Flyer",
    subtitle: "Event Poster • WIN Church Accra Campus",
    year: "2026",
    client: "WIN Church Accra Campus",
    collection: "Church & Faith",
    description:
      "Paper-textured church service flyer combining distressed stencil typography, monochrome portrait masking, red orbital accents, and Linktree QR badge.",
    tags: ["Church Media", "Texture Design", "Monochrome Portrait", "QR"],
    thumbnailUrl: "/images/projects/graphic-win-friday-lizalex.jpg",
    aspectRatio: "square",
    imagePosition: "top",
    status: "published",
  },
  {
    id: "ug-no-to-drugs-campaign",
    title: "UG Says No To Drugs — Panel Poster",
    subtitle: "Awareness Campaign • University of Ghana",
    year: "2026",
    client: "UG Careers & Counselling Directorate",
    collection: "University of Ghana",
    description:
      "Five-panel speaker showcase for the University of Ghana Great Hall awareness summit, integrating bold custom typographic symbols and sponsor credits.",
    tags: ["Event Poster", "Speaker Grid", "Typography", "Campus Media"],
    thumbnailUrl: "/images/projects/graphic-ug-no-to-drugs.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "amalitech-password-day",
    title: "World Password Day Infographic",
    subtitle: "Cybersecurity Awareness • AmaliTech",
    year: "2025",
    client: "AmaliTech",
    collection: "AmaliTech",
    description:
      "Educational security poster combining binary background texture, a branded laptop lock-screen mockup, and six actionable password hygiene rules.",
    tags: ["Infographic", "Tech Branding", "Mockup", "Photoshop"],
    thumbnailUrl: "/images/projects/graphic-amalitech-password-day.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "win-working-for-god-now",
    title: "Working for God Now (Part 2) — Sermon Banner",
    subtitle: "Widescreen Media • Word Impact Nation",
    year: "2026",
    client: "Word Impact Nation",
    collection: "Church & Faith",
    description:
      "16:9 church broadcast and livestream key visual featuring stacked outline-to-solid typography, halftone globe texture, and clean yellow arch portrait framing.",
    tags: ["Livestream Banner", "16:9 Art", "Typography", "Retouching"],
    thumbnailUrl: "/images/projects/graphic-win-working-for-god.jpg",
    aspectRatio: "square",
    imageFit: "contain",
    status: "published",
  },
  {
    id: "ug-boardroom-guest-lecturer",
    title: "From Classroom to Boardroom — Guest Lecture",
    subtitle: "Speaker Spotlight • University of Ghana",
    year: "2026",
    client: "UG Careers & Counselling Directorate",
    collection: "University of Ghana",
    description:
      "Microsoft Teams webinar poster featuring Mr. Daniel Kofi Agamah Esq (Board Secretary, Zenith Bank) framed over an architectural Balme Library backdrop.",
    tags: ["Webinar Flyer", "Portrait Retouching", "Corporate Design"],
    thumbnailUrl: "/images/projects/graphic-ug-boardroom-lecturer.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "genesis-graphic-design-bootcamp",
    title: "Genesis Foundation — 4 Days Design Bootcamp",
    subtitle: "Course Poster • Genesis Foundation",
    year: "2025",
    client: "Genesis Foundation",
    collection: "Brand & Campaigns",
    description:
      "Workshop promotional flyer showcasing an iMac Photoshop workspace preview, floating creative tool icons, course outline card, and event details.",
    tags: ["Workshop Flyer", "Mockup Display", "Course Promo", "Photoshop"],
    thumbnailUrl: "/images/projects/graphic-genesis-bootcamp.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "ug-school-admission-2026",
    title: "University of Ghana — 2026/2027 School Admission",
    subtitle: "Enrollment Flyer • University of Ghana",
    year: "2026",
    client: "University of Ghana Basic School",
    collection: "University of Ghana",
    description:
      "Vibrant enrollment poster covering Creche, Nursery, Primary, and J.H.S admissions with color-coded stage tabs and sketched doodle footer.",
    tags: ["Admission Flyer", "Editorial Grid", "Typography"],
    thumbnailUrl: "/images/projects/graphic-ug-school-admission.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "win-friday-service-online",
    title: "Friday Night Service — Online Google Meet Poster",
    subtitle: "Event Poster • WIN Church Accra Campus",
    year: "2026",
    client: "WIN Church Accra Campus",
    collection: "Church & Faith",
    description:
      "High-energy crimson and geometric-white worship gathering flyer layering cursive script over bold display lettering and monochrome worship cutout.",
    tags: ["Event Flyer", "Script Pairing", "Photoshop", "Social Media"],
    thumbnailUrl: "/images/projects/graphic-win-friday-online.jpg",
    aspectRatio: "square",
    imagePosition: "top",
    status: "published",
  },
  {
    id: "ug-too-smart-campaign",
    title: "Too Smart For This Campaign — Study Group Tip",
    subtitle: "Campus Campaign • University of Ghana",
    year: "2026",
    client: "UG Careers & Counselling Directorate",
    collection: "University of Ghana",
    description:
      "Upbeat student study-group visual blending University of Ghana's clocktower, hand-drawn arrow callouts, and a pinned exam tip note.",
    tags: ["Campus Campaign", "Social Graphic", "Compositing"],
    thumbnailUrl: "/images/projects/graphic-ug-too-smart-campaign.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "amalitech-aws-frame",
    title: "AWS Certified Cloud Practitioner Print Frame",
    subtitle: "Event Prop & Print Design • AmaliTech",
    year: "2025",
    client: "AmaliTech",
    collection: "AmaliTech",
    description:
      "Large-format physical Instagram photo frame prop designed for AmaliTech's first AWS re/Start graduates celebration.",
    tags: ["Print Design", "Event Prop", "Large Format", "Branding"],
    thumbnailUrl: "/images/projects/graphic-amalitech-aws-frame.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "upsa-declaration-of-intent",
    title: "Opoku Ampomah Hall — Declaration of Intent",
    subtitle: "Campaign Poster • UPSA Student Leadership",
    year: "2026",
    client: "Lois Akosua Ohenewaa Gyekye",
    collection: "Brand & Campaigns",
    description:
      "Structured campus election manifesto flyer pairing an authoritative candidate portrait cut-out with a clean framed declaration card and hall badges.",
    tags: ["Campaign Design", "Editorial Manifesto", "Portrait Cutout"],
    thumbnailUrl: "/images/projects/graphic-upsa-declaration-intent.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "ug-back-to-campus",
    title: "Back to Campus — Welcome Poster",
    subtitle: "Campus Campaign • University of Ghana",
    year: "2026",
    client: "UG Careers & Counselling Directorate",
    collection: "University of Ghana",
    description:
      "Vibrant semester welcome visual combining 3D backpack and stationery compositing, sticky-note callouts, and clean blue display typography.",
    tags: ["Compositing", "Campus Campaign", "Photoshop", "Social Media"],
    thumbnailUrl: "/images/projects/graphic-ug-back-to-campus.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "ug-webinar-international-mobility",
    title: "International Credit Mobility Webinar Flyer",
    subtitle: "Event Announcement • UG IPO & Careers",
    year: "2026",
    client: "University of Ghana",
    collection: "University of Ghana",
    description:
      "Dual-directorate Microsoft Teams webinar poster spotlighting guest speaker Ms Iva Rakova with meeting preview mockup and scannable registration QR code.",
    tags: ["Event Flyer", "QR Integration", "Corporate Layout"],
    thumbnailUrl: "/images/projects/graphic-ug-webinar-iva.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "ug-peer-counselling-training",
    title: "Peer Counselling Training Poster",
    subtitle: "Workshop Flyer • University of Ghana",
    year: "2025",
    client: "UG Careers & Counselling Directorate",
    collection: "University of Ghana",
    description:
      "Cobalt-blue training flyer layered over tinted group-session photography with bold serif headline treatment and crisp schedule blocks.",
    tags: ["Training Poster", "Editorial Serif", "Campus Media"],
    thumbnailUrl: "/images/projects/graphic-ug-peer-counselling.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "win-praying-hyde-devotional",
    title: "The Praying Hyde — Daily Devotional Card",
    subtitle: "Editorial Devotional • Word Impact Nation",
    year: "2026",
    client: "Word Impact Nation",
    collection: "Church & Faith",
    description:
      "Clean cream-and-amber devotional editorial featuring feathered praying-hands lighting, scripture excerpt, and minimalist footprint illustration.",
    tags: ["Editorial Card", "Devotional Media", "Clean Typography"],
    thumbnailUrl: "/images/projects/graphic-win-praying-hyde.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "pax-romana-1-day-revival",
    title: "IMCS Pax Romana — 1 Day Revival Poster",
    subtitle: "Church Event • Mary Mother of God",
    year: "2026",
    client: "IMCS Pax Romana",
    collection: "Church & Faith",
    description:
      "Deep royal-blue revival poster featuring a stylized flame mark over geometric display type, motion-blur light streaks, and worship cutout.",
    tags: ["Event Poster", "Church Media", "Photoshop", "Typography"],
    thumbnailUrl: "/images/projects/graphic-pax-revival.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "ug-exam-tips-red-portrait",
    title: "Exam Tips — Preparation & Focus (Dark Edition)",
    subtitle: "Editorial Series • University of Ghana",
    year: "2026",
    client: "UG Careers & Counselling Directorate",
    collection: "University of Ghana",
    description:
      "Dramatic red-and-black editorial campaign poster pairing moody student portrait lighting with high-contrast serif + script title lockup.",
    tags: ["Art Direction", "Color Grading", "Typography", "Poster"],
    thumbnailUrl: "/images/projects/graphic-ug-exam-tips-red.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "ug-exam-tips-blue-portrait",
    title: "Exam Tips — Preparation & Focus (Light Edition)",
    subtitle: "Editorial Series • University of Ghana",
    year: "2026",
    client: "UG Careers & Counselling Directorate",
    collection: "University of Ghana",
    description:
      "Crisp white-and-navy companion variation of the Exam Tips campaign using mathematical texture overlays and clean geometric wave framing.",
    tags: ["Campaign Variant", "Editorial Poster", "Typography"],
    thumbnailUrl: "/images/projects/graphic-ug-exam-tips-blue-portrait.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "ug-exam-tips-calculator",
    title: "Examination Tips — Strengthen Weak Areas",
    subtitle: "Editorial Series • University of Ghana",
    year: "2026",
    client: "UG Careers & Counselling Directorate",
    collection: "University of Ghana",
    description:
      "Deep royal-blue academic tip card featuring a crisp scientific calculator and pen visual balanced against a clean message card.",
    tags: ["Social Graphic", "Editorial Layout", "Campus Media"],
    thumbnailUrl: "/images/projects/graphic-ug-exam-tips-blue.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "ug-exam-tips-past-questions",
    title: "Examination Tips — Practice Past Questions",
    subtitle: "Editorial Series • University of Ghana",
    year: "2026",
    client: "UG Careers & Counselling Directorate",
    collection: "University of Ghana",
    description:
      "Minimal crimson-on-light study tip graphic built around shallow-depth macro stationery photography and scannable footer contacts.",
    tags: ["Minimalist Design", "Campaign Series", "Typography"],
    thumbnailUrl: "/images/projects/graphic-ug-exam-tips-past-questions.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "amalitech-memorial-day",
    title: "Genocide Against the Tutsi Memorial Tribute",
    subtitle: "Commemorative Visual • AmaliTech",
    year: "2025",
    client: "AmaliTech",
    collection: "AmaliTech",
    description:
      "Solemn commemorative social graphic blending warm candlelit photography, subtle tech line-art header pattern, and a custom Rwanda flag corner ribbon.",
    tags: ["Editorial Flyer", "Photo Blending", "Social Media"],
    thumbnailUrl: "/images/projects/graphic-amalitech-memorial.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "safe-touch-midwifery-flyer",
    title: "Safe Touch Midwifery — Services Promo Flyer",
    subtitle: "Healthcare Branding • Safe Touch Midwifery",
    year: "2025",
    client: "Safe Touch Midwifery",
    collection: "Brand & Campaigns",
    description:
      "Healthcare promotional flyer highlighting home nursing and midwifery services with ECG pulse accents, four service photo tiles, and clear booking details.",
    tags: ["Healthcare Flyer", "Commercial Print", "Photo Grid", "Photoshop"],
    thumbnailUrl: "/images/projects/graphic-safetouch-midwifery.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "upsa-chaplaincy-important-notice",
    title: "Catholic Chaplaincy UPSA — Important Notice",
    subtitle: "Announcement Card • St. Gregory the Great",
    year: "2026",
    client: "St. Gregory Chaplaincy UPSA",
    collection: "Church & Faith",
    description:
      "High-visibility sticky-note notice graphic with 3D red push-pin, vertical side-bar title, and crossed-out schedule correction for instant readability.",
    tags: ["Notice Card", "Social Graphic", "Visual Hierarchy"],
    thumbnailUrl: "/images/projects/graphic-upsa-pax-notice.jpg",
    aspectRatio: "square",
    status: "published",
  },
  {
    id: "prayer-addict-apparel-back-print",
    title: "Prayer Addict (James 5:16) — Back Print Apparel",
    subtitle: "Apparel Merch Design • Oversized Back Typography",
    year: "2026",
    client: "Prayer Addict Merch",
    collection: "Brand & Campaigns",
    description:
      "Statement back-print streetwear t-shirt concept combining vertical bold block typography, James 5:16 scripture micro-type, and multi-colorway garment mockups.",
    tags: ["Apparel Design", "Merch Mockups", "Typography", "Streetwear"],
    thumbnailUrl: "/images/projects/graphic-prayer-addict-back-print.jpg",
    aspectRatio: "square",
    imageFit: "contain",
    caseStudyDetails: {
      challenge:
        "Design a bold, wearable faith-inspired apparel collection that translates cleanly across dark and rich garment dyes.",
      solution:
        "Created an oversized vertical wordmark anchored by James 5:16 scripture copy and paired it with a crisp circular chest crest across Navy, Charcoal, and Burgundy tees.",
      deliverables: [
        "Oversized Back Print Vector",
        "Circular Chest Emblem",
        "Multi-Colorway Mockup Presentation",
      ],
    },
    status: "published",
  },
  {
    id: "prayer-addict-apparel-front-burgundy",
    title: "Prayer Addict — Chest Crest (Dark & Burgundy)",
    subtitle: "Apparel Merch Design • Front Emblem Colorways",
    year: "2026",
    client: "Prayer Addict Merch",
    collection: "Brand & Campaigns",
    description:
      "Front chest badge placement study showcasing the circular praying-hands emblem on Navy, Charcoal Black, and Burgundy t-shirt mockups.",
    tags: ["Apparel Design", "Emblem Logo", "Merch Mockups"],
    thumbnailUrl: "/images/projects/graphic-prayer-addict-front-burgundy.jpg",
    aspectRatio: "square",
    imageFit: "contain",
    status: "published",
  },
  {
    id: "prayer-addict-apparel-front-white",
    title: "Prayer Addict — Chest Crest (Navy, Black & White)",
    subtitle: "Apparel Merch Design • Light & Dark Contrast",
    year: "2026",
    client: "Prayer Addict Merch",
    collection: "Brand & Campaigns",
    description:
      "Inverted dark-ink and white-ink crest application across Navy, Black, and Crisp White cotton tees to verify badge legibility on light fabrics.",
    tags: ["Apparel Design", "Badge System", "Print Ready"],
    thumbnailUrl: "/images/projects/graphic-prayer-addict-front-white.jpg",
    aspectRatio: "square",
    imageFit: "contain",
    status: "published",
  },
];

/**
 * ============================================================================
 * CONTENT & VIDEO EDITING PROJECTS (/work/video-editing)
 * ============================================================================
 * Supports YouTube URLs (youtube.com/watch?v=... or youtu.be/...),
 * Vimeo URLs (vimeo.com/...), or direct MP4 files (/videos/reel-01.mp4).
 * Set thumbnailUrl for a custom poster frame and switch status to "published".
 */
export const videoProjects: ProjectItem[] = [
  {
    id: "aerobics-fitness-recap-reel",
    title: "Campus Aerobics — Event Highlight Reel",
    subtitle: "Short-Form Reel • 9:16 Social Edit",
    year: "2026",
    client: "Fitness & Lifestyle",
    description:
      "Upbeat 52-second vertical recap cut capturing before-and-after aerobics energy with dynamic captions, beat-synced pacing, and engaging crowd highlights.",
    tags: ["CapCut", "Short-Form Reel", "Dynamic Captions", "Pacing"],
    thumbnailUrl: "/images/projects/video-reel-01-poster.jpg",
    videoUrl: "/videos/video-reel-01.mp4",
    aspectRatio: "portrait",
    imagePosition: "top",
    caseStudyDetails: {
      challenge:
        "Condense a full outdoor aerobics session into a punchy, high-retention 9:16 social reel.",
      solution:
        "Opened with a relatable pre-workout hook, layered bold stylized callouts, and cut reaction moments tightly to the rhythm.",
      deliverables: [
        "9:16 Vertical Master (52s)",
        "Animated Text Overlays",
        "Sound & Rhythm Edit",
      ],
    },
    status: "published",
  },
  {
    id: "win-campus-fellowship-reel",
    title: "Word Impact Nation — Campus Fellowship Reel",
    subtitle: "Community Reel • 9:16 Branded Edit",
    year: "2026",
    client: "WIN Church Accra Campus",
    description:
      "Energetic 49-second community highlight reel for Word Impact Nation Accra Campus featuring branded watermark overlays, candid game moments, and rhythmic cuts.",
    tags: ["Premiere Pro", "CapCut", "Brand Overlay", "Event Recap"],
    thumbnailUrl: "/images/projects/video-reel-02-poster.jpg",
    videoUrl: "/videos/video-reel-02.mp4",
    aspectRatio: "portrait",
    imagePosition: "top",
    caseStudyDetails: {
      challenge:
        "Showcase the warmth and fun of campus fellowship in a shareable vertical format ready for Instagram Reels and TikTok.",
      solution:
        "Applied clean persistent WIN Accra Campus corner branding, upbeat clip transitions, and balanced audio levels across indoor game footage.",
      deliverables: [
        "9:16 Vertical Master (49s)",
        "Custom Brand Watermark",
        "Color & Audio Polish",
      ],
    },
    status: "published",
  },
  {
    id: "worship-atmosphere-reel",
    title: "Worship & Prayer Session — Atmosphere Reel",
    subtitle: "Ministry Reel • 9:16 Vertical Cut",
    year: "2026",
    client: "WIN Church Accra Campus",
    description:
      "Intimate 44-second worship and prayer highlight capturing heartfelt ministry moments with smooth pacing and warm visual framing.",
    tags: ["CapCut", "Color Polish", "Audio Sync", "Vertical Reel"],
    thumbnailUrl: "/images/projects/video-reel-03-poster.jpg",
    videoUrl: "/videos/video-reel-03.mp4",
    aspectRatio: "portrait",
    imagePosition: "top",
    caseStudyDetails: {
      challenge:
        "Preserve the authenticity and emotion of a live worship moment while keeping vertical mobile pacing tight.",
      solution:
        "Selected key expressive frames, leveled ambient audio smoothly, and maintained clean framing across the 44-second cut.",
      deliverables: ["9:16 Vertical Master (44s)", "Audio Leveling", "Social Cut"],
    },
    status: "published",
  },
  {
    id: "win-split-screen-montage",
    title: "Word Impact Nation — Split-Screen Service Montage",
    subtitle: "Multi-Angle Montage • 9:16 Branded Reel",
    year: "2026",
    client: "WIN Church Accra Campus",
    description:
      "Dynamic 34-second multi-panel vertical collage weaving congregation prayer, worship, and preaching clips together under WIN Accra Campus branding.",
    tags: ["Premiere Pro", "Split-Screen Grid", "Montage", "Branding"],
    thumbnailUrl: "/images/projects/video-reel-04-poster.jpg",
    videoUrl: "/videos/video-reel-04.mp4",
    aspectRatio: "portrait",
    imagePosition: "top",
    caseStudyDetails: {
      challenge:
        "Showcase simultaneous service moments—preaching, worship, and congregation prayer—in a single energetic vertical frame.",
      solution:
        "Designed a multi-panel split-screen layout synced to the service soundtrack with persistent WIN Accra Campus branding.",
      deliverables: [
        "9:16 Multi-Panel Edit (34s)",
        "Synced B-Roll Collage",
        "Branded Header Overlay",
      ],
    },
    status: "published",
  },
  {
    id: "sermon-kinetic-captions-reel",
    title: "Called & Chosen — Kinetic Caption Sermon Clip",
    subtitle: "Short-Form Preaching Clip • Retention Edit",
    year: "2026",
    client: "WIN Church Accra Campus",
    description:
      "High-retention 46-second sermon excerpt enhanced with word-highlighted kinetic captions, clean speaker framing, and crisp speech clarity.",
    tags: ["CapCut", "Kinetic Captions", "Speech Polish", "Reels"],
    thumbnailUrl: "/images/projects/video-reel-05-poster.jpg",
    videoUrl: "/videos/video-reel-05.mp4",
    aspectRatio: "portrait",
    imagePosition: "top",
    caseStudyDetails: {
      challenge:
        "Maximize watch-through rate for spoken-word preaching clips on silent-first mobile feeds.",
      solution:
        "Timed dynamic highlighted subtitles to speaker cadence and trimmed pauses for crisp conversational flow.",
      deliverables: [
        "9:16 Vertical Master (46s)",
        "Word-Synced Kinetic Captions",
        "Dialogue Cleanup",
      ],
    },
    status: "published",
  },
];

export const projectsBySlug: Record<DisciplineSlug, ProjectItem[]> = {
  "ui-ux": uiuxProjects,
  "graphic-design": graphicProjects,
  "video-editing": videoProjects,
};

export function getDisciplineBySlug(slug: string): DisciplineInfo | undefined {
  return disciplines.find((item) => item.slug === slug);
}
