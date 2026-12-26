import type { StaticImageData } from "next/image";
import coffeeConnoisseur from "../../public/projects/coffee-connoisseur.jpg";
import crownClothing from "../../public/projects/crown-clothing-min.webp";
import flowbrain from "../../public/projects/flowbrain.jpg";
import imageGallery from "../../public/projects/image-gallery.webp";
import jobsBoard from "../../public/projects/jobs-board.jpg";
import nextjsBlog from "../../public/projects/nextjs-blog.jpg";
import nextjsEcommerce from "../../public/projects/nextjs-ecommerce-hero.webp";
import notesApp from "../../public/projects/notes-app-min.webp";
import onetoolImage from "../../public/projects/onetool.webp";
import onetoolAutomation from "../../public/projects/onetool-automation.webp";
import onetoolQuote from "../../public/projects/onetool-quote.webp";
import onetoolRoute from "../../public/projects/onetool-route.webp";
import smartbrain from "../../public/projects/smartbrain-project-min.webp";
import yelpcamp from "../../public/projects/yelpcamp.webp";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  technology: "Next.js" | "React" | "Node.js";
  image: StaticImageData;
  stack: { name: string; url: string; use: string }[];
  repo: string;
  /** Omitted when the deployment is offline. */
  live?: string;
  iosApp?: string;
  gallery?: { image: StaticImageData; caption: string }[];
};

export const onetool: Project = {
  slug: "onetool",
  title: "OneTool",
  tagline: "Quote it. Get it signed. Get paid.",
  summary:
    "Business management for HVAC, landscaping, cleaning and the trades. Clients, quotes, e-signatures, scheduling, routing, invoices and card payments.",
  description:
    "Most small service businesses run on a spreadsheet, a notes app, a separate invoicing tool and a lot of retyping. OneTool puts the whole job in one place and makes it work from a phone in a truck.",
  technology: "Next.js",
  image: onetoolImage,
  stack: [
    {
      name: "Next.js",
      url: "https://nextjs.org",
      use: "Marketing site, workspace, client portal and help center",
    },
    {
      name: "Convex",
      url: "https://www.convex.dev",
      use: "Real-time database and backend functions",
    },
    {
      name: "Expo",
      url: "https://expo.dev",
      use: "React Native app for iPhone and iPad, on the same backend",
    },
    {
      name: "Clerk",
      url: "https://clerk.com",
      use: "Users, organizations and seats",
    },
    {
      name: "Stripe Connect",
      url: "https://stripe.com/connect",
      use: "Card payments",
    },
    { name: "BoldSign", url: "https://boldsign.com", use: "E-signatures" },
    { name: "Mapbox", url: "https://www.mapbox.com", use: "Routing" },
    {
      name: "AI SDK",
      url: "https://ai-sdk.dev",
      use: "The assistant that answers questions about the business",
    },
  ],
  repo: "https://github.com/xCarter93/onetool",
  live: "https://www.onetool.biz",
  iosApp:
    "https://apps.apple.com/us/app/onetool-small-business-crm/id6757319255",
  gallery: [
    {
      image: onetoolQuote,
      caption:
        "The client reviews and signs the quote on their phone, and it becomes the invoice.",
    },
    {
      image: onetoolRoute,
      caption: "The day’s visits come back as an optimized driving route.",
    },
    {
      image: onetoolAutomation,
      caption: "A visual builder for “when this happens, do that” workflows.",
    },
  ],
};

export const olderProjects: Project[] = [
  {
    slug: "coffee-connoisseur",
    title: "Coffee Connoisseur",
    tagline: "Discover Your Perfect Cup",
    summary:
      "A coffee shop discovery platform that helps users find and rate local coffee shops. Built with Next.js and integrated with the Foursquare API, this application provides a seamless experience for coffee enthusiasts.",
    description:
      "An interactive platform for coffee lovers to discover, rate, and share their favorite local coffee shops. Features include geolocation-based recommendations, user ratings, and detailed shop information.",
    technology: "Next.js",
    image: coffeeConnoisseur,
    stack: [
      {
        name: "Next.js",
        url: "https://nextjs.org",
        use: "React framework for building full-stack web applications",
      },
      {
        name: "TailwindCSS",
        url: "https://tailwindcss.com",
        use: "Utility-first CSS framework for modern web development",
      },
      {
        name: "Foursquare API",
        url: "https://developer.foursquare.com",
        use: "Location data and business information",
      },
      {
        name: "Airtable",
        url: "https://airtable.com",
        use: "Flexible database for storing user preferences and ratings",
      },
    ],
    repo: "https://github.com/xCarter93/nextjs-coffee-connoisseur",
    live: "https://nextjs-coffee-connoisseur.vercel.app",
  },
  {
    slug: "jobs-board",
    title: "Jobs Board",
    tagline: "Career Opportunities Platform",
    summary:
      "A comprehensive job board platform that connects employers with potential candidates. Built with modern web technologies, it offers advanced job search, filtering, and application management features.",
    description:
      "A feature-rich job board application that streamlines the job search and recruitment process. Includes advanced search capabilities, job posting management, and application tracking features.",
    technology: "Next.js",
    image: jobsBoard,
    stack: [
      {
        name: "Next.js",
        url: "https://nextjs.org",
        use: "React framework for full-stack applications",
      },
      {
        name: "Prisma",
        url: "https://prisma.io",
        use: "Next-generation ORM for Node.js",
      },
      {
        name: "PostgreSQL",
        url: "https://postgresql.org",
        use: "Advanced open-source database",
      },
      {
        name: "TailwindCSS",
        url: "https://tailwindcss.com",
        use: "Utility-first CSS framework",
      },
    ],
    repo: "https://github.com/xCarter93/nextjs-job-board",
    live: "https://nextjs-job-board-smoky.vercel.app",
  },
  {
    slug: "nextjs-blog",
    title: "Next.js Blog",
    tagline: "Modern Content Platform",
    summary:
      "A modern, feature-rich blog platform built with Next.js, showcasing best practices in web development. This project demonstrates advanced Next.js features, server-side rendering, and responsive design principles.",
    description:
      "A sophisticated blog platform leveraging Next.js's powerful features for optimal performance and user experience. Built with modern web development practices and responsive design principles.",
    technology: "Next.js",
    image: nextjsBlog,
    stack: [
      {
        name: "Next.js",
        url: "https://nextjs.org",
        use: "React framework for production-grade applications",
      },
      {
        name: "TailwindCSS",
        url: "https://tailwindcss.com",
        use: "Utility-first CSS framework for rapid UI development",
      },
      {
        name: "MDX",
        url: "https://mdxjs.com",
        use: "Markdown for the component era",
      },
    ],
    repo: "https://github.com/xCarter93/nextjs14-blog",
    live: "https://nextjs14-blog-alpha.vercel.app",
  },
  {
    slug: "nextjs-ecommerce",
    title: "Next.js E-commerce",
    tagline: "Modern Shopping Experience",
    summary:
      "A modern e-commerce platform built with Next.js, featuring server-side rendering, dynamic routing, and seamless payment integration. This project demonstrates best practices in building scalable e-commerce solutions.",
    description:
      "A full-featured e-commerce platform that provides a seamless shopping experience. Features include product catalog management, shopping cart functionality, secure checkout, and order tracking.",
    technology: "Next.js",
    image: nextjsEcommerce,
    stack: [
      {
        name: "Next.js",
        url: "https://nextjs.org",
        use: "React framework for production applications",
      },
      {
        name: "Prisma",
        url: "https://prisma.io",
        use: "Next-generation database ORM",
      },
      {
        name: "Stripe",
        url: "https://stripe.com",
        use: "Payment processing integration",
      },
      {
        name: "TailwindCSS",
        url: "https://tailwindcss.com",
        use: "Utility-first CSS framework",
      },
    ],
    repo: "https://github.com/xCarter93/nextjs-ecommerce",
    live: "https://nextjs-ecommerce-one-bay.vercel.app",
  },
  {
    slug: "crown-clothing",
    title: "Crown Clothing",
    tagline: "Modern E-commerce Platform",
    summary:
      "A full-featured e-commerce platform for fashion retail, built with React and Firebase. This project showcases advanced state management, user authentication, and seamless payment processing integration.",
    description:
      "A comprehensive e-commerce solution featuring user authentication, shopping cart functionality, secure payments, and order management. Built with modern web technologies for optimal performance and user experience.",
    technology: "React",
    image: crownClothing,
    stack: [
      {
        name: "React",
        url: "https://reactjs.org",
        use: "JavaScript library for building user interfaces",
      },
      {
        name: "Firebase",
        url: "https://firebase.google.com",
        use: "Backend services for authentication and data storage",
      },
      {
        name: "Redux",
        url: "https://redux.js.org",
        use: "State management for complex applications",
      },
      {
        name: "Stripe",
        url: "https://stripe.com",
        use: "Payment processing integration",
      },
    ],
    repo: "https://github.com/xCarter93/crown-clothing",
    live: "https://crown-clothing-sepia.vercel.app",
  },
  {
    slug: "flowbrain",
    title: "FlowBrain",
    tagline: "Streamline Your Workflow",
    summary:
      "A sophisticated task management and productivity application designed to help users organize their workflow efficiently. Built with modern web technologies, it offers an intuitive interface for managing tasks, projects, and deadlines.",
    description:
      "A comprehensive task management solution that helps users maintain focus and productivity. Features include task organization, project tracking, and intuitive workflow management tools.",
    technology: "React",
    image: flowbrain,
    stack: [
      {
        name: "React",
        url: "https://reactjs.org",
        use: "Frontend framework for building user interfaces",
      },
      {
        name: "Node.js",
        url: "https://nodejs.org",
        use: "Backend runtime environment",
      },
      {
        name: "MongoDB",
        url: "https://mongodb.com",
        use: "NoSQL database for flexible data storage",
      },
      {
        name: "Express",
        url: "https://expressjs.com",
        use: "Web framework for Node.js",
      },
    ],
    repo: "https://github.com/xCarter93/nextjs-notesapp-ai",
  },
  {
    slug: "image-gallery",
    title: "Image Gallery",
    tagline: "Visual Content Management",
    summary:
      "A modern image gallery application featuring dynamic image loading, filtering, and responsive design. Built with React and integrated with advanced image optimization techniques for optimal performance.",
    description:
      "A sleek and responsive image gallery application that provides users with an intuitive interface for viewing and managing visual content. Features include image categorization, search functionality, and smooth transitions.",
    technology: "React",
    image: imageGallery,
    stack: [
      {
        name: "React",
        url: "https://reactjs.org",
        use: "Frontend library for building user interfaces",
      },
      {
        name: "TailwindCSS",
        url: "https://tailwindcss.com",
        use: "Utility-first CSS framework",
      },
      {
        name: "Cloudinary",
        url: "https://cloudinary.com",
        use: "Cloud-based image management",
      },
      {
        name: "Framer Motion",
        url: "https://framer.com/motion",
        use: "Animation library for React",
      },
    ],
    repo: "https://github.com/xCarter93/nextjs13-image-gallery",
    live: "https://nextjs13-image-gallery.vercel.app",
  },
  {
    slug: "notes-app",
    title: "Notes App",
    tagline: "Streamlined Note Taking",
    summary:
      "A minimalist yet powerful note-taking application built with modern web technologies. Features include real-time saving, markdown support, and organization tools for efficient note management.",
    description:
      "A clean and efficient note-taking application designed for simplicity and functionality. Features include markdown support, categories, search functionality, and automatic saving.",
    technology: "React",
    image: notesApp,
    stack: [
      {
        name: "React",
        url: "https://reactjs.org",
        use: "Frontend library for user interfaces",
      },
      {
        name: "Firebase",
        url: "https://firebase.google.com",
        use: "Backend and real-time database",
      },
      {
        name: "TailwindCSS",
        url: "https://tailwindcss.com",
        use: "Utility-first CSS framework",
      },
      {
        name: "React Markdown",
        url: "https://github.com/remarkjs/react-markdown",
        use: "Markdown rendering",
      },
    ],
    repo: "https://github.com/xCarter93/nextjs-notesapp",
  },
  {
    slug: "smartbrain",
    title: "SmartBrain",
    tagline: "AI-Powered Face Detection",
    summary:
      "An AI-powered facial recognition application that uses machine learning to detect faces in images. Built with React and integrated with advanced AI APIs for accurate face detection.",
    description:
      "An intelligent application that leverages machine learning to detect and analyze faces in images. Features include user authentication, image URL processing, and face location highlighting.",
    technology: "React",
    image: smartbrain,
    stack: [
      {
        name: "React",
        url: "https://reactjs.org",
        use: "Frontend framework for user interfaces",
      },
      {
        name: "Node.js",
        url: "https://nodejs.org",
        use: "Backend runtime environment",
      },
      {
        name: "PostgreSQL",
        url: "https://postgresql.org",
        use: "Relational database",
      },
      {
        name: "Clarifai API",
        url: "https://clarifai.com",
        use: "AI-powered image recognition",
      },
    ],
    repo: "https://github.com/xCarter93/smartbrain-project",
  },
  {
    slug: "yelpcamp",
    title: "YelpCamp",
    tagline: "Discover Your Next Adventure",
    summary:
      "A comprehensive campground review platform inspired by Yelp, built for outdoor enthusiasts. Features include user reviews, campground listings, and interactive maps for discovering camping locations.",
    description:
      "A feature-rich platform for camping enthusiasts to discover, review, and share their favorite campgrounds. Includes location mapping, user reviews, and detailed campground information.",
    technology: "Node.js",
    image: yelpcamp,
    stack: [
      {
        name: "Node.js",
        url: "https://nodejs.org",
        use: "Backend runtime environment",
      },
      {
        name: "Express",
        url: "https://expressjs.com",
        use: "Web application framework",
      },
      { name: "MongoDB", url: "https://mongodb.com", use: "NoSQL database" },
      {
        name: "Mapbox",
        url: "https://mapbox.com",
        use: "Interactive mapping platform",
      },
    ],
    repo: "https://github.com/xCarter93/YelpCamp",
  },
];

export const projects = [onetool, ...olderProjects];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
