import { useState } from "react";

export default function Services() {
    const [hoveredCard, setHoveredCard] = useState(null);

    const services = [
        {
            id: 1,
            icon: "⚛️",
            title: "ReactJS Applications",
            description: "Build fast, interactive, and scalable single-page applications using modern ReactJS architecture, hooks, and best practices.",
            gradient: "from-blue-500 to-cyan-500",
            tools: ["React", "JSX", "Hooks", "Context API", "React Router"]
        },
        {
            id: 2,
            icon: "🧩",
            title: "Full Stack Development",
            description: "Develop complete web solutions with frontend, backend, APIs, and database integration using modern full stack technologies.",
            gradient: "from-green-500 to-emerald-500",
            tools: ["Node.js", "Express", "MongoDB", "REST APIs"]
        },
        {
            id: 3,
            icon: "🎨",
            title: "Frontend Design",
            description: "Create responsive, user-friendly, and modern UI designs using HTML, CSS, JavaScript, and Tailwind CSS with animations.",
            gradient: "from-purple-500 to-pink-500",
            tools: ["HTML5", "CSS3", "Tailwind", "Responsive"]
        },
        {
            id: 4,
            icon: "💾",
            title: "Backend APIs",
            description: "Design and develop robust REST APIs with proper authentication, validation, error handling, and scalable database architecture.",
            gradient: "from-orange-500 to-red-500",
            tools: ["Java", "Express", "MongoDB", "MySQL"]
        },
        {
            id: 5,
            icon: "🔐",
            title: "Authentication & Security",
            description: "Implement secure authentication systems using JWT, encryption, and best security practices to protect user data.",
            gradient: "from-indigo-500 to-blue-500",
            tools: ["JWT", "Encryption", "Security", "Bcryptjs"]
        },
    ];

    return (
        <section id="services" className="relative min-h-screen bg-linear-to-br from-[#0f1216] via-[#1a1f26] to-[#0f1216] text-white pt-20 pb-20 px-4 overflow-hidden">

            <div className="absolute top-20 left-10 w-72 h-72 bg-linear-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-linear-to-bl from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>

            <div className="max-w-7xl mx-auto relative z-10">

                <div className="text-center mb-20">
                    <div className="inline-block mb-4">
                        <span className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-400 text-sm font-semibold animate-pulse">
                            ✨ My Services
                        </span>
                    </div>

                    <h2 className="text-5xl sm:text-6xl font-bold mb-6 relative">
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-green-400 to-cyan-400 animate-pulse">
                            What I Offer
                        </span>
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-1 bg-linear-to-r from-cyan-400 to-green-400 rounded-full blur-sm"></div>
                    </h2>

                    <p className="text-gray-300 mt-16 max-w-2xl mx-auto text-lg leading-relaxed">
                        As a passionate full-stack developer, I build modern, responsive, and scalable web applications
                        <span className="text-green-400 font-semibold"> using the latest technologies</span> and best practices.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            onMouseEnter={() => setHoveredCard(service.id)}
                            onMouseLeave={() => setHoveredCard(null)}
                            className="group relative"
                            style={{
                                animation: `slideIn 0.6s ease-out ${index * 0.1}s both`
                            }}
                        >
                            <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-0.5 bg-linear-to-r ${service.gradient} blur`}></div>

                            <div className="relative bg-linear-to-br from-[#1a1f26] to-[#0f1216] rounded-2xl p-8 border border-[#242a31] group-hover:border-transparent transition-all duration-300 h-full">

                                <div className="relative mb-6">
                                    <div className={`absolute inset-0 bg-linear-to-r ${service.gradient} rounded-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300 blur-lg`}></div>
                                    <div className="relative text-5xl p-4 rounded-lg bg-linear-to-br from-gray-800 to-gray-900 group-hover:scale-110 transition-transform duration-300 inline-block">
                                        {service.icon}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold mb-4 text-gray-100 group-hover:text-green-400 transition-colors duration-300">
                                    {service.title}
                                </h3>

                                <p className="text-gray-400 text-base leading-relaxed mb-6 group-hover:text-gray-300 transition-colors duration-300">
                                    {service.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {service.tools.map((tool) => (
                                        <span
                                            key={tool}
                                            className={`text-xs px-3 py-1 rounded-full bg-linear-to-r ${service.gradient} bg-opacity-10 text-gray-300 border border-gray-600 group-hover:border-gray-400 transition-all duration-300`}
                                        >
                                            {tool}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-2 text-green-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-2">
                                    <span>Learn more</span>
                                    <span className="text-xl">→</span>
                                </div>
                                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-linear-to-r from-transparent via-white to-transparent -skew-x-12 group-hover:translate-x-full" style={{ transformOrigin: "left" }}></div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center p-12 rounded-2xl bg-linear-to-r from-cyan-500/10 via-green-500/10 to-cyan-500/10 border border-cyan-400/20 backdrop-blur-sm hover:border-cyan-400/50 transition-all duration-300">
                    <h3 className="text-2xl font-bold mb-4 text-gray-100">Ready to start your project?</h3>
                    <p className="text-gray-300 mb-6 max-w-xl mx-auto">
                        Let's collaborate and build something amazing together. I'm excited to bring your ideas to life!
                    </p>
                    <button onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })} className="relative group px-8 py-3 text-lg font-semibold overflow-hidden rounded-lg bg-linear-to-r from-green-500 to-cyan-500 text-black shadow-lg shadow-green-500/50 hover:shadow-xl hover:shadow-green-400/70 transition-all duration-300 transform hover:scale-105 active:scale-95">
                        <span className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 -translate-x-full group-hover:translate-x-full transition-all duration-500"></span>
                        <span className="relative">Get In Touch</span>
                    </button>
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
