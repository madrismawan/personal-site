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
    title: "Booking with Payment Integration",
    category: "Web Application",
    description:
      "A web-based booking system designed to manage tour and trip reservations with integrated online payments and modern deployment infrastructure.",
    content:
      "This project is a booking system developed to handle tour guide and trip reservations in a seamless and efficient workflow.\n\nI built the application using Next.js and deployed it using Docker, Traefik, and VPS infrastructure integrated with Cloudflare for improved performance and security. The system includes a full booking flow for travel and trip reservations, allowing users to easily select and book services.\n\n",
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
      "Integrated payment gateway Xendit for seamless and secure transaction processing",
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
    slug: "microservices-saas-platform",
    title: "Microservices SaaS Platform",
    category: "Web Application / SaaS",
    description:
      "Scalable microservices-based SaaS platform designed to manage purchasing, warehouse, fleet, and human resource operations.",
    content:
      "This project is a modular SaaS platform built using a microservices architecture to support multiple business operations, including purchasing, warehouse management, fleet (delivery), and human resources.\n\nEach module is developed as an independent service, allowing flexible deployment, scaling, and maintenance. The system is designed to enable businesses to subscribe only to the modules they need, making it highly adaptable for different operational requirements.\n\nThe backend is built with Golang (Gin) for high performance, Redis for caching, and PostgreSQL for reliable data storage. Inter-service communication is implemented using REST APIs and webhook-based event-driven mechanisms, enabling asynchronous data exchange between services.\n\nThis approach ensures loose coupling between services, improves system flexibility, and allows easier integration with external systems. The architecture is designed with a long-term vision to support SaaS productization and future evolution into fully event-driven systems using message brokers.",
    techStack: [
      "Golang (Gin)",
      "PostgreSQL",
      "Redis",
      "REST API",
      "Microservices Architecture",
      "Docker",
      "Traefik",
      "Webhook Integration"
    ],
    highlights: [
      "Designed and implemented microservices architecture for modular SaaS platform",
      "Developed independent services for Purchasing, Warehouse, Fleet, and Human Resource modules",
      "Implemented webhook-based event-driven communication between services",
      "Enabled modular subscription-based system for SaaS productization",
      "Built scalable RESTful APIs for internal and external integrations",
      "Designed system architecture ready for future message queue adoption"
    ],
    href: "https://jli.jangkar.io/",
    thumbnail: "/images/project/microservices/1.jpg",
    images: ["/images/project/microservices/2.png","/images/project/microservices/3.png"],
    date: "2025-01-01",
  },
  {
    slug: "microservices-saas-platform",
    title: "Microservices SaaS Platform",
    category: "Web Application / SaaS",
    description:
      "Scalable microservices-based SaaS platform designed to manage purchasing, warehouse, fleet, and human resource operations.",
    content:
      "This project is a modular SaaS platform built using a microservices architecture to support multiple business operations, including purchasing, warehouse management, fleet (delivery), and human resources.\n\nEach module is developed as an independent service, allowing flexible deployment, scaling, and maintenance. The system is designed to enable businesses to subscribe only to the modules they need, making it highly adaptable for different operational requirements.\n\nThe backend is built with Golang (Gin) for high performance, Redis for caching, and PostgreSQL for reliable data storage. Inter-service communication is implemented using REST APIs and webhook-based event-driven mechanisms, enabling asynchronous data exchange between services.\n\nThis approach ensures loose coupling between services, improves system flexibility, and allows easier integration with external systems. The architecture is designed with a long-term vision to support SaaS productization and future evolution into fully event-driven systems using message brokers.",
    techStack: [
      "Golang (Gin)",
      "PostgreSQL",
      "Redis",
      "REST API",
      "Microservices Architecture",
      "Docker",
      "Traefik",
      "Webhook Integration"
    ],
    highlights: [
      "Designed and implemented microservices architecture for modular SaaS platform",
      "Developed independent services for Purchasing, Warehouse, Fleet, and Human Resource modules",
      "Implemented webhook-based event-driven communication between services",
      "Enabled modular subscription-based system for SaaS productization",
      "Built scalable RESTful APIs for internal and external integrations",
      "Designed system architecture ready for future message queue adoption"
    ],
    href: "https://jli.jangkar.io/",
    thumbnail: "/images/project/imvestland/1.png",
    images: ["/images/project/imvestland/2.png","/images/project/imvestland/3.png"],
    date: "2025-01-01",
  },
];
