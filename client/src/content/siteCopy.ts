/**
 * Final Look & Feel — copy aligned to the approved full-page comp.
 */

export const PILLAR_CATEGORIES = [
  { num: "01", label: "Residential Communities", to: "/#projects" as const },
  { num: "02", label: "Coastal Developments", to: "/#projects" as const },
  { num: "03", label: "Mixed-Use Destinations", to: "/#projects" as const },
] as const;

export const COPY = {
  hero: {
    nav: [
      { label: "Home", to: "/" as const },
      { label: "About us", to: "/#about-more" as const },
      { label: "Projects", to: "/#projects" as const },
      { label: "Lifestyle", to: "/#lifestyle" as const },
      { label: "News", to: "/news" as const },
      { label: "Contact", to: "/#footer-contact" as const },
    ],
    labelsLeft: ["It starts with J", "It grows into everything", "/26"],
    center:
      "At J Communities, we design destinations where lifestyle, architecture, and community come together seamlessly.",
    headline: "BUILDING MORE THAN HOMES.\nCREATING LIVING EXPERIENCES.",
    ctaExplore: "Explore our projects",
  },

  intro: {
    craftedLines: ["Every", "Project is", "Crafted", "With"],
    body:
      "J Communities is a forward-thinking real estate developer committed to making vibrant, sustainable communities.",
    cta: "More about us",
    microLabels: [
      "Purpose, blending thoughtful design,",
      "Prime locations, and elevated living standards.",
    ],
    microYear: "/26",
    headline: "Building better communities",
  },

  lifestyle: {
    headline: "Spaces designed for every lifestyle",
    labelsRight: ["It starts with J", "It grows into everything", "/26"],
  },

  pillars: {
    headline:
      "From coastal escapes to urban destinations, our developments are designed to match every lifestyle.",
    cta: "View all projects",
  },

  value: {
    listTitle: "Why J Communities?",
    points: [
      {
        num: "01",
        title: "Prime locations",
        body: "Carefully selected locations with high growth potential.",
      },
      {
        num: "02",
        title: "Smart design",
        body: "Driven by a balance of functionality, beauty, and comfort.",
      },
      {
        num: "03",
        title: "Quality you can trust",
        body: "Built with attention to every detail.",
      },
      {
        num: "04",
        title: "Community first",
        body: "Designed to foster connection, vitality, and a sense of belonging.",
      },
    ],
    photoLead:
      "Whether you are looking for your new home or a smart investment, J Communities is your trusted partner.",
    photoCta: "Download Company Profile",
    photoCtaHref: "/downloads/j-communities-company-profile.pdf",
  },

  projects: {
    kicker: "Portfolio",
    title: "Our projects",
    lead:
      "Two exceptional coastal destinations: Jura in Ain Sokhna, along the captivating Red Sea, and Jamila on the North Coast, overlooking the enchanting Mediterranean. Each offers a world of its own, where breathtaking views, elevated experiences, and exceptional living come together.",
  },

  news: {
    kicker: "News & press",
    title: "Latest from J Communities",
    lead:
      "Press coverage and social updates on our projects, initiatives, and community milestones across Egypt.",
    featured: "Featured",
    viewAll: "View all news",
    filterLanguage: "Language",
    filterCategory: "Category",
  },

  footer: {
    journey: "Start your journey today",
    quickLinks: "Quick links",
    social: "Social media",
    contact: "Contact us",
    terms: "Terms & conditions",
    privacy: "Privacy policy",
    copyright: "© 2026 J Communities Developer. All rights reserved.",
    quickItems: [
      { label: "Home", to: "/" as const },
      { label: "About us", to: "/#about-more" as const },
      { label: "Projects", to: "/#projects" as const },
      { label: "Lifestyle", to: "/#lifestyle" as const },
      { label: "News", to: "/news" as const },
    ],
    socialItems: [
      { label: "Facebook", href: "https://www.facebook.com/jcommunitiesofficial/" },
      { label: "Instagram", href: "https://www.instagram.com/jcommunities_/" },
      { label: "YouTube", href: "https://www.youtube.com/@jcommunities" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/jcommunities/" },
    ],
    email: "info@j-communities.com",
  },
} as const;
