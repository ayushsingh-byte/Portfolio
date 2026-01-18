

export const navLinks = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "work",
        title: "Work",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const services = [
    {
        title: "Full-Stack Developer",
        icon: "web", // placeholder
    },
    {
        title: "Cyber Security analyst",
        icon: "backend", // placeholder
    },
    {
        title: "React Native Developer",
        icon: "mobile", // placeholder
    },
    {
        title: "Database Architect",
        icon: "creator", // placeholder
    },
];

const technologies = [
    {
        name: "HTML 5",
        icon: "html",
    },
    {
        name: "CSS 3",
        icon: "css",
    },
    {
        name: "JavaScript",
        icon: "javascript",
    },
    {
        name: "TypeScript",
        icon: "typescript",
    },
    {
        name: "React JS",
        icon: "reactjs",
    },
    {
        name: "Redux Toolkit",
        icon: "redux",
    },
    {
        name: "Tailwind CSS",
        icon: "tailwind",
    },
    {
        name: "Node JS",
        icon: "nodejs",
    },
    {
        name: "MongoDB",
        icon: "mongodb",
    },
    {
        name: "Three JS",
        icon: "threejs",
    },
    {
        name: "git & Github",
        icon: "git",
    },
    {
        name: "figma",
        icon: "figma",
    },
    {
        name: "docker",
        icon: "docker",
    },
];

const experiences = [
    {
        title: "BTech CSE Student",
        company_name: "Parul University",
        icon: "school", // placeholder
        iconBg: "#383E56",
        date: "2023 - 2027",
        points: [
            "Specializing in Network, Server and Cloud Security.",
            "In Association with QuickHeal Cyber Security.",
            "Hands-on experience across Linux administration, web development, Python, Kotlin, Android development, and full-stack engineering.",
            "Building enterprise-grade projects like Quantico and HoneyPot Network.",
        ],
    },
    // Add other experiences if they were job roles, but resume lists Projects primarily.
    // We can treat Projects as distinct items in another section, or mix them here if they were "roles".
    // For now, using Education as the main "experience" item.
];

const projects = [
    {
        name: "Quantico",
        description:
            "An enterprise-grade FinOps platform designed to provide visibility, optimization, and governance over cloud spending. It aggregates metrics from multi-cloud environments (AWS, Azure, GCP) and uses predictive analytics to suggest cost-saving opportunities.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "aws",
                color: "green-text-gradient",
            },
            {
                name: "finops",
                color: "pink-text-gradient",
            },
            {
                name: "python",
                color: "orange-text-gradient",
            },
        ],
        image: "quantico", // placeholder
        source_code_link: "https://github.com/",
    },
    {
        name: "HoneyPot Network",
        description:
            "Enterprise-grade cybersecurity monitoring platform designed to deceive attackers and gather actionable threat intelligence. By deploying decoy services ('honeypots') that mimic vulnerable systems, it captures attack attempts.",
        tags: [
            {
                name: "security",
                color: "blue-text-gradient",
            },
            {
                name: "python",
                color: "green-text-gradient",
            },
            {
                name: "network",
                color: "pink-text-gradient",
            },
        ],
        image: "honeypot", // placeholder
        source_code_link: "https://github.com/",
    },
    {
        name: "Light House",
        description:
            "A modern, fast, and responsive frontend website built using React + Vite, combining the power of HTML, CSS, and JavaScript with a clean component-based architecture.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "vite",
                color: "green-text-gradient",
            },
            {
                name: "tailwind",
                color: "pink-text-gradient",
            },
        ],
        image: "lighthouse", // placeholder
        source_code_link: "https://github.com/",
    },
    {
        name: "Ecommerce Website",
        description:
            "A responsive E-commerce website using HTML, CSS, and JavaScript. The website seamlessly adapts to different screen sizes, providing an optimal user experience.",
        tags: [
            {
                name: "html",
                color: "blue-text-gradient",
            },
            {
                name: "css",
                color: "green-text-gradient",
            },
            {
                name: "js",
                color: "pink-text-gradient",
            },
        ],
        image: "ecommerce", // placeholder
        source_code_link: "https://github.com/",
    },
];

const contact = {
    address: "B-302 Sangeeta Saswatam Mariya Patha, Khajpura, Patna, Bihar 800014",
    email: "secondayush3@gmail.com",
    phone: "+91 7466 077 218",
};

export { services, technologies, experiences, projects, contact };
