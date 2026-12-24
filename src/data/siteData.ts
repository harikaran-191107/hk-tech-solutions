export const COMPANY_INFO = {
  name: "HK TECH SOLUTIONS",
  tagline: "Build. Create. Innovate.",
  description:
    "A modern digital services company delivering high-performance websites, Android apps, and creative design solutions.",
  whatsappNumber: "919361022124", // Placeholder: Replace with actual WhatsApp number (country code + number, no +)
  whatsappDisplay: "+91 93610 22124",
  email: "harikaran191107@gmail.com", // Placeholder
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
  category: "Development" | "Creative & Content";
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
      "Fast, responsive websites tailored for businesses, portfolios, and startups.",
    fullDesc:
      "We build modern, mobile-first websites using clean code and industry-best frameworks. Every website is optimized for speed, accessibility, and search engines.",
    category: "Development",
    iconName: "Globe",
    features: [
      "Custom responsive UI/UX design",
      "Clean structure & metadata",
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
    slug: "poster-design",
    title: "Poster Design",
    shortDesc:
      "Eye-catching digital and print-ready posters for events, promotions, and brands.",
    fullDesc:
      "Stand out with custom-designed posters crafted for events, product launches, and academic or business promotions.",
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
      "We craft distinctive, scalable logos that work across websites, apps, and print.",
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
      "Custom Business Website",
      "Modern Logo Design & Brand Identity",
      "Launch-ready Brand Creatives",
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
      "Full-scale websites or Android apps built to your exact specifications.",
    features: [
      "Website / Android App",
      "Performance Optimization",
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
    a: "We do not offer a post-delivery warranty period.",
  },
];

export const PORTFOLIO_ITEMS = [
  {
    title: "Sample Business Website",
    category: "Website Development",
    desc: "A clean, responsive corporate website layout (placeholder showcase — actual client projects will be added here).",
    tags: ["Next.js", "Tailwind CSS"],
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
];
