/*
 * PROJECT DATA — the single source of truth for the Projects page cards
 * and for every project details page (project.html?id=<id>).
 *
 * To add a project: add one object below. Every field except
 * id, title, category, summary and tags is optional; sections whose
 * data is missing are simply not shown.
 *
 *   id          unique, used in the URL: project.html?id=<id>
 *   title       project name
 *   category    short label shown above the title
 *   status      optional; shown as the first tag on the card + as a fact on the details page
 *   type        optional ("Mobile Application", ...)
 *   summary     text used on the card and as the details-page subtitle
 *   tags        tags shown on the card
 *   icon        FontAwesome icon used by the placeholder (no image yet)
 *   image       optional main image, e.g. "images/arc.png"
 *   imageFit    optional "contain" to show the whole image uncropped
 *   imageAlt    alt text for that image
 *   overview    optional array of paragraphs ("About The Project")
 *   techTitle / tech   optional technologies / tools section
 *   goals, features, role, challenges   optional sections (arrays of text)
 *   galleryTitle / gallery   optional [{ src, alt }]; first one is the large tile
 *   links       optional [{ label, url, icon, type: "live" | "github" }]
 */
const PROJECTS = [
    {
        id: "arcadia",
        title: "Arcadia Gaming Store",
        category: "Web Development",
        summary: "Modern e-commerce website for gaming equipment with user authentication, product details, shopping cart, and account management.",
        subtitle: "A modern e-commerce website designed for gaming enthusiasts, offering gaming equipment and accessories through a smooth, responsive, and user-friendly shopping experience.",
        tags: ["PHP", "MySQL", "JavaScript", "CSS"],
        icon: "fa-gamepad",
        image: "images/arc.png",
        imageAlt: "Arcadia Gaming Store Homepage",
        overview: [
            "Arcadia is a simple Gaming Store, full-stack e-commerce website developed for selling gaming equipment and accessories. The website provides users with an interactive shopping experience including authentication, product browsing, product details, shopping cart functionality and account management."
        ],
        techTitle: "Technologies",
        tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
        galleryTitle: "Website Screens",
        gallery: [
            { src: "images/archome.png", alt: "Arcadia Gaming Store Homepage" },
            { src: "images/arcproduct.png", alt: "Arcadia Gaming Store Products" },
            { src: "images/arclog.png", alt: "Arcadia Gaming Store Login" }
        ],
        links: [
            { label: "Live Website", url: "https://arcadia-gaming.freehosting.dev/", icon: "fas fa-globe", type: "live" },
            { label: "View on GitHub", url: "https://github.com/lalimue/arcadia-gaming", icon: "fab fa-github", type: "github" }
        ]
    },
    {
        id: "eduinsight",
        title: "EduInsight — Student Analytics",
        category: "Data Analytics",
        summary: "Interactive student performance analytics dashboard for monitoring GPA, attendance, course scores, and identifying students who may need academic support.",
        subtitle: "An interactive student performance analytics dashboard designed to visualize academic performance, attendance, course scores, and identify students who may need academic support.",
        tags: ["Python", "Streamlit", "Pandas"],
        icon: "fa-chart-line",
        image: "images/edu.png",
        imageAlt: "EduInsight Student Analytics Dashboard",
        overview: [
            "EduInsight is a student performance analytics dashboard developed to provide a clear overview of academic data. The dashboard allows users to monitor student performance, analyze GPA and attendance, compare course scores, and identify students who may require additional academic support."
        ],
        techTitle: "Technologies",
        tech: ["Python", "Streamlit", "Pandas", "Data Analytics"],
        galleryTitle: "Dashboard Screens",
        gallery: [
            { src: "images/edu-dashboard.png", alt: "EduInsight Dashboard" }
        ],
        links: [
            { label: "Live Dashboard", url: "https://eduinsight-analytics.streamlit.app", icon: "fas fa-chart-line", type: "live" },
            { label: "View on GitHub", url: "https://github.com/lalimue/EduInsight-Student-Analytics", icon: "fab fa-github", type: "github" }
        ]
    },
    {
        id: "memora",
        title: "Memora — AI Screenshot Memory Assistant",
        category: "Graduation Project",
        status: "In Development",
        type: "Mobile Application",
        summary: "An AI-powered screenshot memory assistant that analyzes screenshots, extracts relevant information, and organizes saved content into categories for easy access.",
        overview: [
            "An AI-powered screenshot memory assistant that analyzes screenshots, extracts relevant information, and organizes saved content into categories for easy access."
        ],
        tags: ["Flutter", "Dart", "Gemini API", "SQLite (sqflite)"],
        icon: "fa-mobile-screen",
        image: "images/memora.png",
        imageAlt: "Memora app promotional mockup showing the splash, onboarding, memories and category screens",
        imageFit: "contain",
        techTitle: "Technologies",
        tech: ["Flutter", "Dart", "Gemini API", "SQLite (sqflite)"],
        featuresTitle: "Key Features",
        features: ["Save", "Categorize", "Find", "Sync"],
        galleryTitle: "App Screens",
        gallery: [
            { src: "images/memora.png", alt: "Memora app promotional mockup showing the splash, onboarding, memories and category screens" }
        ],
        links: [
            { label: "View Figma Design ↗", url: "https://www.figma.com/file/r9vCLwvJirDg1PZWNHkofD?node-id=0:1&locale=en&type=design", icon: "fab fa-figma", type: "live" }
        ]
    },
    {
        id: "vybe",
        title: "VYBE — Gaming Social Ecosystem",
        category: "Personal Project / App Concept",
        status: "Concept / In Development",
        type: "Mobile Application Concept",
        summary: "An AI-powered gaming social ecosystem designed to help players discover games, improve their gaming skills, track their progress, and connect with gaming communities.",
        overview: [
            "An AI-powered gaming social ecosystem designed to help players discover games, improve their gaming skills, track their progress, and connect with gaming communities."
        ],
        tags: ["App Concept", "Gaming", "AI"],
        icon: "fa-gamepad",
        image: "images/vybe.jpeg",
        imageAlt: "VYBE app promotional mockup showing the splash, onboarding, community feed and VYBE AI screens",
        imageFit: "contain",
        featuresTitle: "Key Features",
        features: ["Play", "Connect", "Discover", "AI Assist"],
        galleryTitle: "App Screens",
        gallery: [
            { src: "images/vybe.jpeg", alt: "VYBE app promotional mockup showing the splash, onboarding, community feed and VYBE AI screens" }
        ]
    },
    {
        id: "stc-redesign",
        title: "STC Redesign — Mobile App UI/UX Redesign",
        category: "UI/UX Design",
        type: "UI/UX Redesign Project",
        summary: "A redesign concept for the mySTC mobile application, focusing on improving the user interface, visual hierarchy, usability, and overall user experience.",
        overview: [
            "A redesign concept for the mySTC mobile application, focusing on improving the user interface, visual hierarchy, usability, and overall user experience."
        ],
        tags: ["Figma", "UI/UX Design"],
        icon: "fa-pen-ruler",
        image: "images/stc-redesign.jpeg",
        imageAlt: "mySTC app redesign: nine mobile screens including home, login, Qitaf rewards and store",
        imageFit: "contain",
        techTitle: "Tools",
        tech: ["Figma"],
        galleryTitle: "Redesign Screens",
        gallery: [
            { src: "images/stc-redesign.jpeg", alt: "mySTC app redesign: nine mobile screens including home, login, Qitaf rewards and store" }
        ],
        links: [
            { label: "View Figma Design ↗", url: "https://www.figma.com/file/J538ci8UPAJPNBSFb9nY5L?node-id=0:1&locale=en&type=design", icon: "fab fa-figma", type: "live" }
        ]
    }
];
