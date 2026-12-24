export const COMPANY_INFO = {
  name: "HK TECH SOLUTIONS",
  tagline: "Build. Create. Innovate.",
  description:
    "A modern digital services company delivering high-performance websites, Android apps, web applications, SEO, and creative design solutions.",
  whatsappNumber: "919999999999", // Placeholder: Replace with actual WhatsApp number (country code + number, no +)
  whatsappDisplay: "+91 99999 99999",
  email: "contact@hktechsolutions.com", // Placeholder
  location: "India (Remote & Global Delivery)",
  upiApps: ["Google Pay", "PhonePe", "Paytm", "BHIM & All UPI Apps"],
  paymentNote:
    "Payment terms (100% upfront or 50% advance + 50% before final delivery) are confirmed with you in your official WhatsApp quotation before work begins.",
};

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hello HK TECH SOLUTIONS, I would like to enquire about your digital services.";
  const msg = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: "Development" | "Maintenance & Growth" | "Creative & Content";
  iconName: string;
  features: string[];
  deliverables: string[];
  timeline: string;
  startingPrice: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "website-development",
    title: "Website Development",
    shortDesc:
      "Fast, responsive, SEO-ready websites tailored for businesses, portfolios, and startups.",
    fullDesc:
      "We build modern, mobile-first websites using clean code and industry-best frameworks. Every website is optimized for speed, accessibility, and search engines.",
    category: "Development",
    iconName: "Globe",
    features: [
      "Custom responsive UI/UX design",
      "SEO-friendly structure & metadata",
      "WhatsApp & contact integration",
      "Fast loading & performance optimization",
    ],
    deliverables: [
      "Complete source code / deployment",
      "Google Drive delivery package",
      "Watermarked preview during review",
    ],
    timeline: "5–14 days (scope dependent)",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I am interested in Website Development. Please share a quotation.",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortDesc:
      "Conversion-focused online stores with product catalogs, cart flows, and smooth checkout.",
    fullDesc:
      "Launch your online store with intuitive product browsing, category filtering, and streamlined order workflows designed to maximize customer trust.",
    category: "Development",
    iconName: "ShoppingCart",
    features: [
      "Product catalog & category management",
      "Responsive mobile shopping experience",
      "WhatsApp or UPI order flow integration",
      "SEO-ready product pages",
    ],
    deliverables: [
      "Storefront deployment",
      "Product upload guidance",
      "Google Drive handover",
    ],
    timeline: "10–21 days (scope dependent)",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I want to build an E-commerce Website. Please share details.",
  },
  {
    slug: "android-app-development",
    title: "Android App Development",
    shortDesc:
      "Native and cross-platform Android applications built for performance and usability.",
    fullDesc:
      "From utility apps to business platforms, we design and develop reliable Android applications with clean interfaces and smooth navigation.",
    category: "Development",
    iconName: "Smartphone",
    features: [
      "Modern Material UI design",
      "Offline & online data handling",
      "Optimized APK / AAB build",
      "Device compatibility testing",
    ],
    deliverables: [
      "Signed APK / AAB build",
      "Source code via Google Drive",
      "Testing preview build",
    ],
    timeline: "14–30 days (scope dependent)",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I need an Android App developed. Let's discuss my requirements.",
  },
  {
    slug: "web-applications",
    title: "Web Applications",
    shortDesc:
      "Custom interactive web apps, dashboards, and SaaS tools engineered for scale.",
    fullDesc:
      "We engineer full-stack web applications tailored to your business workflows, featuring responsive interfaces, clean architecture, and reliable performance.",
    category: "Development",
    iconName: "Layers",
    features: [
      "Custom workflow & logic",
      "Modern React / Next.js architecture",
      "API & database integration",
      "Responsive across all screen sizes",
    ],
    deliverables: [
      "Production web application",
      "Documentation & handover",
      "Google Drive archive",
    ],
    timeline: "14–30+ days (scope dependent)",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I would like to build a custom Web Application.",
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance",
    shortDesc:
      "Ongoing updates, bug fixes, speed checks, and content refreshes to keep your site healthy.",
    fullDesc:
      "Keep your website secure, fast, and up to date without technical headaches. We handle content updates, layout fixes, and performance checks.",
    category: "Maintenance & Growth",
    iconName: "Wrench",
    features: [
      "Regular content & image updates",
      "Broken link & bug fixes",
      "Speed & mobile responsiveness checks",
      "Backup & Google Drive archiving",
    ],
    deliverables: [
      "Monthly or per-task update reports",
      "Verified live changes",
    ],
    timeline: "Ongoing / On-demand",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I need Website Maintenance support for my existing site.",
  },
  {
    slug: "android-app-maintenance",
    title: "Android App Maintenance",
    shortDesc:
      "App updates, UI refinements, crash fixes, and Android OS compatibility upgrades.",
    fullDesc:
      "Ensure your Android app stays compatible with newer Android versions and runs smoothly for your users.",
    category: "Maintenance & Growth",
    iconName: "Settings",
    features: [
      "Bug & crash resolution",
      "UI/UX refinements",
      "SDK & dependency updates",
      "Performance tuning",
    ],
    deliverables: [
      "Updated APK / AAB",
      "Changelog summary",
    ],
    timeline: "Ongoing / On-demand",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I need Android App Maintenance for my app.",
  },
  {
    slug: "seo",
    title: "SEO (Search Engine Optimization)",
    shortDesc:
      "On-page SEO, technical audits, metadata optimization, and search visibility improvements.",
    fullDesc:
      "Improve your website's visibility on search engines with structured metadata, sitemap configuration, speed optimization, and keyword-aligned content.",
    category: "Maintenance & Growth",
    iconName: "Search",
    features: [
      "Technical SEO & speed audit",
      "Meta tags, Open Graph & schema setup",
      "Sitemap.xml & Robots.txt configuration",
      "On-page keyword optimization",
    ],
    deliverables: [
      "SEO audit & implementation",
      "Before/after checklist",
    ],
    timeline: "5–10 days",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I want to improve my website's SEO. Please share details.",
  },
  {
    slug: "poster-design",
    title: "Poster Design",
    shortDesc:
      "Eye-catching digital and print-ready posters for events, promotions, and brands.",
    fullDesc:
      "Stand out with custom-designed posters crafted for social media, events, product launches, and academic or business promotions.",
    category: "Creative & Content",
    iconName: "Image",
    features: [
      "Custom typography & layout",
      "High-resolution print & digital formats",
      "Watermarked preview before final delivery",
      "Revisions as per agreed terms",
    ],
    deliverables: [
      "PNG / JPG / PDF files via Google Drive & WhatsApp",
    ],
    timeline: "1–3 days",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I need a Poster Design. Please share your quotation.",
  },
  {
    slug: "presentation-design",
    title: "Presentation Design",
    shortDesc:
      "Clean, persuasive pitch decks, business presentations, and academic slide decks.",
    fullDesc:
      "Transform your ideas into visually compelling slides. Ideal for startups pitching investors, businesses, and students.",
    category: "Creative & Content",
    iconName: "Presentation",
    features: [
      "Structured visual storytelling",
      "Custom icons, charts & layouts",
      "Consistent brand styling",
      "Editable PPTX & PDF export",
    ],
    deliverables: [
      "PPTX / PDF files via Google Drive",
    ],
    timeline: "2–5 days",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I need a Presentation Design. Let's discuss.",
  },
  {
    slug: "logo-design",
    title: "Logo Design",
    shortDesc:
      "Memorable, modern brand marks and logos that define your business identity.",
    fullDesc:
      "We craft distinctive, scalable logos that work across websites, apps, social media, and print.",
    category: "Creative & Content",
    iconName: "PenTool",
    features: [
      "Multiple initial concepts",
      "Scalable vector formats",
      "Color & monochrome variations",
      "Watermarked preview for review",
    ],
    deliverables: [
      "SVG, PNG, PDF files via Google Drive",
    ],
    timeline: "2–5 days",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I am looking for a custom Logo Design.",
  },
  {
    slug: "content-writing",
    title: "Content Writing",
    shortDesc:
      "Clear, engaging website copy, product descriptions, and brand messaging.",
    fullDesc:
      "Communicate your value clearly with well-structured, SEO-friendly copywriting tailored to your audience.",
    category: "Creative & Content",
    iconName: "FileText",
    features: [
      "Website & landing page copy",
      "SEO-aligned headings & structure",
      "Proofread & clarity-focused",
      "Revisions as per agreed terms",
    ],
    deliverables: [
      "Document delivered via Google Drive & WhatsApp",
    ],
    timeline: "2–4 days",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I need Content Writing services.",
  },
  {
    slug: "social-media-design",
    title: "Social Media Design",
    shortDesc:
      "Cohesive social media posts, banners, and promotional graphics for brand growth.",
    fullDesc:
      "Keep your social channels consistent and engaging with custom-designed posts, story templates, and campaign banners.",
    category: "Creative & Content",
    iconName: "Share2",
    features: [
      "Platform-sized graphics (Instagram, LinkedIn, etc.)",
      "Brand-consistent templates",
      "Fast turnaround",
      "Watermarked preview before final delivery",
    ],
    deliverables: [
      "High-res PNG/JPG pack via Google Drive",
    ],
    timeline: "1–4 days",
    startingPrice: "Quote on WhatsApp",
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I need Social Media Design creatives.",
  },
];

export const PACKAGES = [
  {
    name: "Student Special Package",
    badge: "For Students",
    highlight: false,
    description:
      "Affordable digital & design support tailored for college projects, portfolios, and academic presentations.",
    features: [
      "Portfolio Website or Project Landing Page",
      "Presentation Design / Poster Design",
      "Free Limited-Time Consultation",
      "Free Limited Sample Preview",
      "Student-friendly pricing (Quote on WhatsApp)",
    ],
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I am a student and would like to know more about the Student Special Package.",
  },
  {
    name: "Startup Launch Package",
    badge: "Most Popular",
    highlight: true,
    description:
      "Everything a new startup needs to launch online with a strong, trustworthy digital presence.",
    features: [
      "Custom Business Website (Responsive + SEO)",
      "Modern Logo Design & Brand Identity",
      "Social Media Launch Creatives",
      "WhatsApp Enquiry Integration",
      "Startup-friendly bundle pricing",
    ],
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I am interested in the Startup Launch Package. Please share a quotation.",
  },
  {
    name: "Custom Enterprise / Growth",
    badge: "Tailored",
    highlight: false,
    description:
      "Full-scale web applications, e-commerce platforms, or Android apps built to your exact specifications.",
    features: [
      "Web App / E-commerce / Android App",
      "Technical SEO & Performance Optimization",
      "Ongoing Maintenance Options",
      "Dedicated WhatsApp Quotation & Milestones",
      "Google Drive Final Handover",
    ],
    whatsappMessage:
      "Hello HK TECH SOLUTIONS, I need a Custom Package quotation for my project.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "WhatsApp Enquiry & Free Consultation",
    desc: "Message us on WhatsApp with your idea. Enjoy a free limited-time consultation to clarify your goals and scope.",
  },
  {
    step: "02",
    title: "Quotation & Free Limited Sample",
    desc: "Receive a clear WhatsApp quotation. Where applicable, we share a free limited sample or wireframe before you commit.",
  },
  {
    step: "03",
    title: "Design, Build & Watermarked Preview",
    desc: "We build your project and share watermarked previews for review and revisions according to agreed terms.",
  },
  {
    step: "04",
    title: "UPI Payment & Final Delivery",
    desc: "Complete payment via UPI (GPay, PhonePe, Paytm) with a PDF invoice, and receive final files via WhatsApp & Google Drive.",
  },
];

export const MARKETING_OFFERS = [
  {
    title: "Festival & Seasonal Offers",
    desc: "Special limited-time discounts during major festivals and seasonal campaigns.",
    badge: "Limited Time",
  },
  {
    title: "Referral Discount",
    desc: "Refer a friend or business to HK TECH SOLUTIONS and unlock exclusive discounts on your next project.",
    badge: "Refer & Save",
  },
  {
    title: "Cashback & Loyalty Benefits",
    desc: "Returning clients receive priority support, loyalty perks, and special cashback offers.",
    badge: "Loyalty",
  },
  {
    title: "Social Sharing Discount",
    desc: "Share your experience or tag us on social media to claim a special sharing discount.",
    badge: "Share & Earn",
  },
];

export const FAQS = [
  {
    q: "How do I start a project with HK TECH SOLUTIONS?",
    a: "Simply click any 'Enquire on WhatsApp' button on our website. We handle all enquiries directly via WhatsApp and offer a free limited-time consultation.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept UPI payments only — including Google Pay, PhonePe, Paytm, and other UPI apps. You will receive an official PDF invoice.",
  },
  {
    q: "What is your payment schedule?",
    a: "Our payment arrangement (either 100% upfront or 50% advance and 50% before final delivery) is confirmed clearly in your WhatsApp quotation before work begins.",
  },
  {
    q: "Do I need to create an account or login?",
    a: "No! We have no customer login and no admin dashboard. Everything is communicated smoothly via WhatsApp, and final files are delivered via WhatsApp and Google Drive.",
  },
  {
    q: "Do you provide free samples or previews?",
    a: "Yes, we offer free limited samples where applicable and share watermarked previews during the review stage. Revisions are provided according to agreed terms.",
  },
  {
    q: "Is there a warranty period after delivery?",
    a: "We do not offer a post-delivery warranty period, but you can opt for our Website Maintenance or Android App Maintenance services for ongoing support.",
  },
];

export const PORTFOLIO_ITEMS = [
  {
    title: "Sample Business Website",
    category: "Website Development",
    desc: "A clean, responsive corporate website layout (placeholder showcase — actual client projects will be added here).",
    tags: ["Next.js", "Tailwind CSS", "SEO"],
  },
  {
    title: "Sample E-Commerce Storefront",
    category: "E-commerce Development",
    desc: "Modern product catalog and mobile-first shopping experience (placeholder showcase).",
    tags: ["React", "Responsive UI", "WhatsApp Order"],
  },
  {
    title: "Sample Brand & Logo Identity",
    category: "Logo & Poster Design",
    desc: "Minimalist geometric brand identity and promotional poster kit (placeholder showcase).",
    tags: ["Vector Logo", "Brand Kit", "Print Ready"],
  },
];

export const TESTIMONIALS = [
  {
    name: "Client Name (Placeholder)",
    role: "Startup Founder",
    quote:
      "Placeholder testimonial: Genuine client feedback will be published here once collected. We never invent customer reviews.",
  },
  {
    name: "Student Client (Placeholder)",
    role: "Engineering Student",
    quote:
      "Placeholder testimonial: Real student project and presentation design reviews will be featured here.",
  },
  {
    name: "Business Owner (Placeholder)",
    role: "Retail & E-commerce",
    quote:
      "Placeholder testimonial: Verified client stories and outcomes will be added here.",
  },
];
