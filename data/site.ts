export const company = {
  name: "BYTEINFOMEDIA",
  displayName: "ByteInfomedia",
  legalName: "Byte InfoMedia LLP",
  logo: "/byteinfomedia-logo.png",
  favicon: "/favicon.ico",
  faviconPng16: "/favicon-16x16.png",
  faviconPng32: "/favicon-32x32.png",
  faviconPng48: "/favicon-48x48.png",
  appleTouchIcon: "/apple-touch-icon.png",
  taglineLine1: "CLOUD SERVICES | DIGITAL MARKETING",
  taglineLine2: "Cloud & Digital Growth Solutions",
  address: "First Floor, Plot No. 27, Sector 19, Nanda Enclave, Dwarka, Delhi - 110075",
  addressLines: [
    "First Floor, Plot No. 27, Sector 19,",
    "Nanda Enclave, Dwarka, Delhi - 110075",
  ],
  phone: "+91 70427 27803",
  phoneHref: "tel:+917042727803",
  whatsappHref: "https://wa.me/917042727803",
  email: "support@byteinfomedia.com",
  website: "https://www.byteinfomedia.com/",
  linkedin: "https://www.linkedin.com/company/byte-infomedia",
  instagram: "https://www.instagram.com/byte_infomedia_/",
  instagramHandle: "byte_infomedia_",
  description:
    "BYTEINFOMEDIA delivers cloud, DevOps, AI, website development, SEO and digital marketing solutions for modern businesses.",
};

export const serviceNav = [
  { label: "Cloud Services", href: "/cloud-services/" },
  { label: "Cyber Security", href: "/cyber-security/" },
  { label: "Generative AI", href: "/generative-ai/" }, 
  { label: "Managed Services", href: "/managed-services/" },

] as const;

export const techSolutionsServiceNav = serviceNav;

export const brandingServiceNav = [
  { label: "Website Development", href: "/website-development/" },
  // { label: "SEO", href: "/search-engine-optimization/" },
  { label: "Content Writing", href: "/content-writing/" },
  { label: "Social Media Marketing", href: "/social-media-marketing/" },
  { label: "Performance Marketing", href: "/performance-marketing/" },
] as const;

export const headerNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  ...serviceNav,
] as const;

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Digital Marketing", href: "/digital-marketing/" },
  { label: "Tech Solutions", href: "/tech-solutions/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact Us", href: "/#assessment" },
] as const;

export const serviceFormOptions = [
  "Cloud Services",
  "Managed Services",
  "Cyber Security",
  "Generative AI",
  "AWS Migration",
  "DevOps Automation",
  "Other",
];

export const contactMethodOptions = [
  "Phone Call",
  "WhatsApp",
  "Email",
  "Video Consultation",
];

export const homeImages = {
  hero: "/images/home/hero-cinematic.jpg",
  about: "/images/home/about-partner.jpg",
  cloudServices: "/images/home/cloud-services.jpg",
  managedServices: "/images/home/managed-services.jpg",
  cyberSecurity: "/images/home/cyber-security.jpg",
  generativeAi: "/images/home/generative-ai.jpg",
} as const;

export const contactConfig = {
  phoneNumber: "+917042727803",
  whatsappNumber: "917042727803",
  whatsappMessage:
    "Hello! I'd like to know more about your cloud, DevOps, and digital marketing services.",
} as const;
