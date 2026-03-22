export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  content: string;
  techStack?: string[];
  highlights?: string[];
  href: string;
  thumbnail?: string;
  images: string[];
  date: string;
}

export const projects: Project[] = [
  {
    slug: "booking-system-hennibalitour",
    title: "Booking System",
    category: "Web Application",
    description:
      "A web-based booking system designed to manage tour and trip reservations with integrated online payments and modern deployment infrastructure.",
    content:
      "This project is a booking system developed to handle tour guide and trip reservations in a seamless and efficient workflow.\n\nI built the application using Next.js and deployed it using Docker, Traefik, and VPS infrastructure integrated with Cloudflare for improved performance and security. The system includes a full booking flow for travel and trip reservations, allowing users to easily select and book services.\n\nKey contributions include implementing CI/CD pipelines for automated deployment, integrating a payment gateway for secure transactions, and designing a scalable system architecture. The platform focuses on reliability, performance, and maintainability to support real-world usage.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Prisma ORM",
      "Xendit Payment Gateway",
      "PostgreSQL",
    ],
    highlights: [
      "Developed end-to-end booking system for tour and trip reservations",
      "Implemented CI/CD pipeline for automated build and deployment",
      "Containerized application using Docker and managed routing with Traefik",
      "Deployed and configured system on VPS with Cloudflare integration for security and performance",
      "Integrated payment gateway for seamless and secure transaction processing",
    ],
    href: "https://hennibalitour.com/",
    thumbnail: "/images/project/hennibalitour/5.png",
    images: ["/images/project/hennibalitour/1.png","/images/project/hennibalitour/2.png","/images/project/hennibalitour/6.png","/images/project/hennibalitour/4.png"],
    date: "2025-08-01",
  },
  // {
  //   slug: "wordpress-ad-imvestland",
  //   title: "Company Profile imvestland",
  //   category: "Wordpress",
  //   description:
  //     "Custom WordPress website for a real estate agency with Elementor page builder and plugin integration.",
  //   content:
  //     "This project is a WordPress-based company profile website developed to showcase business information and offer land investment opportunities to potential clients.\n\nThe website focuses on delivering clear and structured content, allowing users to easily explore company background, available investment options, and key offerings. It is designed with a responsive layout to ensure accessibility across devices.\n\nI customized the WordPress setup by configuring themes and plugins, ensuring the website is optimized for performance, usability, and content management. The platform serves as a digital presence to support branding, marketing, and user engagement.",
  //   techStack: [
  //     "WordPress",
  //     "Elementor",
  //     "Plugin Integration",
  //   ],
  //   highlights: [
  //     "Developed company profile website to present business and investment offerings",
  //     "Configured plugins and CMS features for efficient content management",
  //   ],
  //   href: "https://ad.imvestland.ch/",
  //   thumbnail: "/images/project/imvestland/1.png",
  //   images: ["/images/project/imvestland/2.png","/images/project/imvestland/3.png"],
  //   date: "2025-03-20",
  // },
  {
    slug: "warehouse-management-system",
    title: "Warehouse Management System",
    category: "Web Application",
    description:
      "Custom web application for managing warehouse operations and inventory control.",
    content:
      "This project is a WordPress-based company profile website developed to showcase business information and offer land investment opportunities to potential clients.\n\nThe website focuses on delivering clear and structured content, allowing users to easily explore company background, available investment options, and key offerings. It is designed with a responsive layout to ensure accessibility across devices.\n\nI customized the WordPress setup by configuring themes and plugins, ensuring the website is optimized for performance, usability, and content management. The platform serves as a digital presence to support branding, marketing, and user engagement.",
    techStack: [
      "Golang (Gin)",
      "PostgreSQL",
      "Next.js",
      "REST API",
      "Webhook Integration"
    ],
    highlights: [
      "Developed warehouse management system for inventory tracking and stock control",
      "Designed modules for inbound, outbound, transfer, adjustment, and stock opname",
      "Implemented webhook-based integration for inter-system communication",
      "Built stock reporting features for operational monitoring and insights",
      "Ensured data accuracy and consistency across inventory transactions"
    ],
    href: "https://jli.jangkar.io/",
    thumbnail: "/images/project/imvestland/1.png",
    images: ["/images/project/imvestland/2.png","/images/project/imvestland/3.png"],
    date: "2025-03-20",
  },
];
