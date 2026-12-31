// Services: cardText and cardItems appear on the service cards; intro and capabilities on each service page.
export const services = [
  {
    id: "software-development", title: "Software Development", category: "Software",
    intro: "Build a new product or replace the software that slows your team down.",
    cardText: "Custom web, mobile and enterprise applications engineered for performance, security and scale.",
    cardItems: ["Web & mobile apps", "ERP & business systems", "APIs & integrations"],
    capabilities: ["Web and mobile applications", "Custom business systems", "APIs and integrations"],
  },
  {
    id: "it-solutions", title: "IT Solutions", category: "IT",
    intro: "Give your team a more dependable foundation for its day-to-day operations.",
    cardText: "Reliable infrastructure, networking, cloud and support that keep your operations running smoothly.",
    cardItems: ["Network & infrastructure", "Cloud & hosting", "IT support & consulting"],
    capabilities: ["Networks and infrastructure", "Cloud and hosting", "IT support and consulting"],
  },
  {
    id: "creative-branding", title: "Creative Branding", category: "Branding",
    intro: "Give your brand a clear identity and carry it through your digital experience.",
    cardText: "Identities, visuals and digital presence that make your brand memorable and consistent everywhere.",
    cardItems: ["Logo & identity", "UI/UX design", "Digital marketing"],
    capabilities: ["Brand identity", "UI and UX design", "Digital brand applications"],
  },
  {
    id: "professional-training", title: "Professional Training", category: "Training",
    intro: "Help your team build skills they can apply to their work.",
    cardText: "Practical, industry-focused programs that build the digital skills your team and community need.",
    cardItems: ["Software & IT courses", "Corporate upskilling", "Internship programs"],
    capabilities: ["Software and IT courses", "Corporate upskilling", "Internship programs"],
  },
];

export const projects = [
  {
    id: "umrago", name: "Umrago", type: "Travel platform", product: true, style: "umrago",
    description: "An Umrah travel platform connecting pilgrims with travel agencies in Ethiopia.",
    background: "Umrago brings Umrah packages and agency information into one place, so pilgrims can explore options as they plan their journey.",
    features: ["Browse travel agency profiles", "Compare Umrah packages side by side", "Contact agencies through direct chat"],
    image: "/assets/umrago-mecca.webp",
    imageAlt: "The Grand Mosque in Mecca at night",
    url: "https://umrago.et/", label: "Visit Umrago",
  },
  {
    id: "mohammed-hamidin", name: "Sheikh Mohammed Hamidin", type: "Android app", style: "hamidin",
    description: "Audio and video lessons in an Android app with BeWide listed for support.",
    background: "Listeners can browse and play lessons without creating an account. Africa Media Network publishes the app on Google Play and lists a BeWide email address for support.",
    artLabel: "ሙሐመድ",
    url: "https://play.google.com/store/apps/details?hl=en&id=com.bewidetechnologies.muhammedhamidin", label: "View on Google Play",
  },
  {
    id: "hamid-musa", name: "Sheikh Hamid Musa", type: "Android app", style: "musa",
    description: "An Android app for Sheikh Hamid Musa’s lessons, with BeWide listed for support.",
    background: "The app organizes Sheikh Hamid Musa’s audio and video lessons for playback without a sign-in. Africa Media Network publishes the app on Google Play and lists a BeWide email address for support.",
    artLabel: "ሐሚድ",
    url: "https://play.google.com/store/apps/details?hl=en&id=com.bewidetechnologies.hamidmusa", label: "View on Google Play",
  },
];

// Featured projects. Each one gets a page at /work/<id>/. Optional details appear on the page once filled in:
//   overview: "A few sentences about the project."
//   delivered: ["What you built", "Another item"]
//   result: "What changed for the client."
//   url: "https://the-live-project.com/"
//   images: [{ src: "/assets/projects/file.webp", alt: "What the picture shows" }]  (files go in public/assets/projects/)
// Search engines are asked to skip a project page until it has an overview.
export const work = [
  {
    id: "restaurant-ordering-app", name: "Restaurant Ordering App", category: "Web & Mobile", service: "software-development", client: "Amani Cafe and Restaurant",
    logo: "/assets/figma-home/imgClientAmaniPng.png", logoWidth: 173, style: "amani",
    summary: "A web and mobile project for Amani Cafe and Restaurant.",
    overview: "", delivered: [], result: "", url: "", images: [],
  },
  {
    id: "brand-identity-system", name: "Brand Identity System", category: "Branding", service: "creative-branding", client: "Deeperpoint",
    logo: "/assets/figma-home/imgClientDeeperpointPng.png", logoWidth: 188, style: "deeperpoint",
    summary: "A brand identity project for Deeperpoint.",
    overview: "", delivered: [], result: "", url: "", images: [],
  },
  {
    id: "community-platform", name: "Community Platform", category: "Web & Mobile", service: "software-development", client: "Dae’wa TV",
    logo: "/assets/figma-home/imgClientDaewaPng.png", logoWidth: 109, style: "daewa",
    summary: "A web and mobile community platform for Dae’wa TV.",
    overview: "", delivered: [], result: "", url: "", images: [],
  },
  {
    id: "campus-network-setup", name: "Campus Network Setup", category: "Infrastructure", service: "it-solutions", client: "Addis Ababa University Muslim Students Union",
    logo: "/assets/figma-home/imgClientAauPng.png", logoWidth: 110, style: "campus",
    summary: "A network infrastructure project for the Addis Ababa University Muslim Students Union.",
    overview: "", delivered: [], result: "", url: "", images: [],
  },
  {
    id: "logo-visual-language", name: "Logo & Visual Language", category: "Branding", service: "creative-branding", client: "",
    logo: "/assets/figma-home/imgClientCalligraphyPng.png", logoWidth: 105, style: "calligraphy",
    summary: "A logo and visual language project built around calligraphy.",
    overview: "", delivered: [], result: "", url: "", images: [],
  },
  {
    id: "corporate-website", name: "Corporate Website", category: "Web & Mobile", service: "software-development", client: "",
    logo: "/assets/figma-home/imgClientWPng.png", logoWidth: 112, style: "corporate",
    summary: "A corporate website project.",
    overview: "", delivered: [], result: "", url: "", images: [],
  },
];

export const process = [
  ["Discover", "We listen, research and define the problem, goals and success metrics with you."],
  ["Design", "We shape the experience, architecture and brand so every detail has a purpose."],
  ["Build", "Agile development with regular demos keeps you in control at every stage."],
  ["Launch & Grow", "We deploy, train your team and keep supporting you as your business evolves."],
];

export const email = "contact@bewidetech.com";
export const phone = "+251 92 222 2343";

// Web3Forms access key for the contact form. It is visible in the page, so it is not a secret.
// While it is empty, the form opens an email draft instead of sending.
export const formKey = "";
