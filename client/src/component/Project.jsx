import { Code2, ExternalLink, Github } from "lucide-react";
import { useState } from "react";

export default function Project() {
    const [activeFilter, setActiveFilter] = useState("all");
    const [hoveredProject, setHoveredProject] = useState(null);

    const projects = [
        {
            id: 1,
            title: "Smart Contact Book",
            description: "A full-stack MERN application that allows users to securely store, manage, search, and organize contacts with authentication and responsive UI. Built with modern UI animations and optimized performance.",
            image: "📒",
            technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
            category: "fullstack",
            github: "https://github.com/Mathesh-299/Smart_Contact_Book",
            live: "https://smart-contact-book-vcci.vercel.app/",
            gradient: "from-cyan-500 to-blue-500",
            highlights: [
                "JWT-based authentication",
                "Add, edit & delete contacts",
                "Search & filter functionality",
                "Protected routes",
                "Responsive modern UI"
            ]
        },
        {
            id: 2,
            title: "Turf Hub",
            description: "An online turf booking system that allows users to view available turfs, check time slots, and book grounds in real-time. Includes admin panel for turf management and secure JWT authentication.",
            image: "⚽",
            technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
            category: "fullstack",
            github: "https://github.com/Mathesh-299/Turf_Hub",
            live: "https://turf-hub-orcin.vercel.app/",
            gradient: "from-green-500 to-emerald-500",
            highlights: [
                "Real-time slot booking",
                "Admin turf management",
                "JWT authentication",
                "Image upload with Multer",
                "Responsive dashboard"
            ]
        },
        {
            id: 3,
            title: "NPO Website",
            description: "A responsive website developed for a Non-Profit Organization with dynamic sections, donation awareness content, and modern UI design.",
            image: "🌍",
            technologies: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
            category: "frontend",
            github: "#",
            live: "https://npo-website.vercel.app/",
            gradient: "from-purple-500 to-pink-500",
            highlights: [
                "Modern responsive design",
                "Smooth animations",
                "SEO-friendly structure",
                "Optimized performance"
            ]
        },
        {
            id: 4,
            title: "Authentication API",
            description: "A secure backend authentication system built with Node.js and Express.js featuring JWT authentication, password hashing, and protected API routes.",
            image: "🔐",
            technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "bcrypt"],
            category: "backend",
            github: "https://github.com/Mathesh-299/Authentication",
            live: "https://authentication-tlb9.onrender.com/api/",
            gradient: "from-orange-500 to-red-500",
            highlights: [
                "JWT token generation",
                "Password hashing with bcrypt",
                "Protected routes middleware",
                "RESTful API structure"
            ]
        },
        {
            id: 5,
            title: "Portfolio Website",
            description: "A modern developer portfolio showcasing projects, skills, and experience with smooth animations and responsive design.",
            image: "💼",
            technologies: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
            category: "frontend",
            github: "https://github.com/Mathesh-299/Mathesh_M",
            live: "#",
            gradient: "from-indigo-500 to-purple-500",
            highlights: [
                "Animated UI components",
                "Fully responsive layout",
                "Project showcase section",
                "Optimized performance"
            ]
        }
    ];

    const categories = [
        { id: "all", label: "All Projects", count: projects.length },
        { id: "frontend", label: "Frontend", count: projects.filter(p => p.category === "frontend").length },
        { id: "backend", label: "Backend", count: projects.filter(p => p.category === "backend").length },
        { id: "fullstack", label: "Full Stack", count: projects.filter(p => p.category === "fullstack").length }
    ];

    const filteredProjects = activeFilter === "all"
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <section id="projects" className="relative min-h-screen bg-linear-to-br from-[#0f1216] via-[#1a1f26] to-[#0f1216] text-white pt-40 pb-20 px-4 overflow-hidden">

            {/* Animated background orbs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-linear-to-bl from-green-500/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-linear-to-tr from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>

            <div className="max-w-7xl mx-auto relative z-10">

                {/* Header */}
                <div className="text-center mb-20">
                    <div className="inline-block mb-4">
                        <span className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-400 text-sm font-semibold animate-pulse">
                            💼 Portfolio
                        </span>
                    </div>

                    <h2 className="text-5xl sm:text-6xl font-bold mb-6 relative">
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-purple-400 animate-pulse">
                            Featured Projects
                        </span>
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-40 h-1 bg-linear-to-r from-purple-400 to-pink-400 rounded-full blur-sm"></div>
                    </h2>

                    <p className="text-gray-300 mt-16 max-w-2xl mx-auto text-lg leading-relaxed">
                        Explore my latest projects showcasing expertise in
                        <span className="text-purple-400 font-semibold"> frontend, backend, and full-stack development</span>
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap gap-3 justify-center mb-16" style={{ animation: "slideIn 0.6s ease-out 0.1s both" }}>
                    {categories.map((cat, idx) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveFilter(cat.id)}
                            style={{ animation: `slideIn 0.6s ease-out ${0.15 + idx * 0.05}s both` }}
                            className={`px-6 py-2.5 rounded-lg font-semibold transition-all duration-300 border ${activeFilter === cat.id
                                    ? "bg-linear-to-r from-purple-500 to-pink-500 text-white border-purple-400 shadow-lg shadow-purple-500/50"
                                    : "bg-gray-900/50 border-gray-700 text-gray-300 hover:border-gray-600 hover:bg-gray-900/80"
                                }`}
                        >
                            {cat.label}
                            <span className={`ml-2 text-xs font-bold px-2 py-0.5 rounded-full ${activeFilter === cat.id ? "bg-white/20" : "bg-gray-800"
                                }`}>
                                {cat.count}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, idx) => (
                        <div
                            key={project.id}
                            style={{ animation: `slideIn 0.6s ease-out ${0.2 + idx * 0.05}s both` }}
                            className="group relative h-full"
                            onMouseEnter={() => setHoveredProject(project.id)}
                            onMouseLeave={() => setHoveredProject(null)}
                        >
                            {/* Glow Effect */}
                            <div className={`absolute inset-0 bg-linear-to-r ${project.gradient} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl group-hover:blur-2xl`}></div>

                            {/* Card */}
                            <div className="relative h-full bg-linear-to-br from-[#1a1f26] to-[#0f1216] rounded-2xl p-6 border border-[#242a31] group-hover:border-gray-600 transition-all duration-300 overflow-hidden flex flex-col">

                                {/* Project Image/Icon Area */}
                                <div className={`w-full h-40 bg-linear-to-br ${project.gradient} rounded-xl mb-4 flex items-center justify-center text-6xl opacity-80 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-105`}>
                                    {project.image}
                                </div>

                                {/* Project Title */}
                                <h3 className="text-xl font-bold text-gray-100 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:bg-[linear-gradient(to_right,rgb(168_85_247),rgb(236_72_153))] transition-all duration-300 mb-2">
                                    {project.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 text-sm mb-4 grow leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Highlights */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.highlights.map((highlight, i) => (
                                        <span
                                            key={i}
                                            className="text-xs px-2.5 py-1 rounded-full bg-gray-900/50 border border-gray-700 text-gray-300 hover:border-gray-600 transition-colors"
                                        >
                                            ✨ {highlight}
                                        </span>
                                    ))}
                                </div>

                                {/* Technologies */}
                                <div className="mb-4">
                                    <p className="text-xs text-gray-500 mb-2 font-semibold">TECH STACK</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((tech, i) => (
                                            <span
                                                key={i}
                                                className={`text-xs px-3 py-1.5 rounded-lg bg-linear-to-r ${project.gradient} bg-opacity-20 text-transparent bg-clip-text font-semibold border border-gray-700 group-hover:border-gray-600 transition-all`}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Links */}
                                <div className="flex gap-3 pt-4 border-t border-gray-700">
                                    <a
                                        href={project.github}
                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gray-900/50 border border-gray-700 text-gray-300 hover:border-gray-600 hover:bg-gray-900/80 transition-all duration-300 hover:scale-105 group/link"
                                    >
                                        <Github size={16} className="group-hover/link:text-purple-400 transition-colors" />
                                        <span className="text-sm font-semibold">Code</span>
                                    </a>
                                    <a
                                        href={project.live}
                                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-linear-to-r ${project.gradient} text-black font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-purple-500/50 group/link`}
                                    >
                                        <ExternalLink size={16} />
                                        <span className="text-sm">Live</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="mt-20 text-center" style={{ animation: "slideIn 0.8s ease-out 0.5s both" }}>
                    <div className="relative group">
                        <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
                        <div className="relative bg-linear-to-br from-[#1a1f26] to-[#0f1216] rounded-2xl p-12 border border-[#242a31] group-hover:border-purple-400/30 transition-all duration-300">
                            <h3 className="text-3xl font-bold mb-4 text-gray-100">
                                Have more projects in mind?
                            </h3>
                            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                                Interested in working together? Let's discuss your next project idea and create something amazing!
                            </p>
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-linear-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-400/70 transition-all duration-300 hover:scale-105"
                            >
                                <Code2 size={18} />
                                Let's Connect
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </section>
    );
}