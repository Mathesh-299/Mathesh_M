import { useState } from "react";

const Techstack = () => {
    const [hoveredTech, setHoveredTech] = useState(null);

    const technologies = [
        {
            category: "Frontend",
            icon: "🎨",
            color: "from-blue-500 to-cyan-500",
            skills: [
                { name: "React", icon: "⚛️", level: 90 },
                { name: "HTML5", icon: "🔷", level: 95 },
                { name: "CSS3", icon: "🎨", level: 93 },
                { name: "Tailwind", icon: "💨", level: 90 },
                { name: "JavaScript", icon: "⚡", level: 92 },
            ],
        },
        {
            category: "Backend",
            icon: "🖥️",
            color: "from-green-500 to-emerald-500",
            skills: [
                { name: "Node.js", icon: "📦", level: 88 },
                { name: "Express.js", icon: "🚀", level: 89 },
                { name: "Java", icon: "☕", level: 85 },
                { name: "RESTful APIs", icon: "🔌", level: 90 },
            ],
        },
        {
            category: "Database & Security",
            icon: "🔐",
            color: "from-purple-500 to-pink-500",
            skills: [
                { name: "MongoDB", icon: "🍃", level: 88 },
                { name: "MySQL", icon: "🗄️", level: 87 },
                { name: "JWT Authentication", icon: "🔑", level: 89 },
            ],
        },
        {
            category: "Tools & Development",
            icon: "🛠️",
            color: "from-yellow-500 to-orange-500",
            skills: [
                { name: "VS Code", icon: "💻", level: 95 },
                { name: "IntelliJ IDEA", icon: "🎯", level: 88 },
                { name: "GitHub", icon: "📝", level: 92 },
                { name: "Postman", icon: "🚁", level: 90 },
                { name: "Problem Solving", icon: "🧩", level: 94 },
            ],
        },
    ];

    const newLocal = "h-1 w-32 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto mt-6 rounded-full";
    return (
        <div id="techstack" className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 pt-40 pb-20 px-4">
            <div className="text-center mb-16">
                <h2 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-blue-500 to-purple-600 mb-4 animate-pulse">
                    Tech Stack & Tools
                </h2>
                <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                    My journey through modern web development and software engineering
                </p>
                <div className={newLocal}></div>
            </div>

            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {technologies.map((tech, idx) => (
                        <div
                            key={idx}
                            className="group relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-800 to-slate-700 p-8 border border-slate-700 hover:border-cyan-400 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 transform hover:scale-105 hover:-translate-y-2"
                        >
                            <div className="absolute inset-0 bg-linear-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl"></div>

                            <div className={`absolute inset-0 bg-linear-to-br ${tech.color} opacity-0 group-hover:opacity-5 blur-xl transition-opacity duration-500 rounded-2xl`}></div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="text-4xl">{tech.icon}</div>
                                    <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-cyan-400 group-hover:to-purple-600 transition-all duration-300">
                                        {tech.category}
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 gap-4">
                                    {tech.skills.map((skill, skillIdx) => (
                                        <div
                                            key={skillIdx}
                                            onMouseEnter={() => setHoveredTech(`${idx}-${skillIdx}`)}
                                            onMouseLeave={() => setHoveredTech(null)}
                                            className="group/skill cursor-pointer"
                                        >
                                            <div
                                                className={`relative p-4 rounded-lg bg-linear-to-r from-slate-700 to-slate-600 border border-slate-600 group-hover/skill:border-cyan-400 transition-all duration-300 ${hoveredTech === `${idx}-${skillIdx}`
                                                        ? "translate-x-2 shadow-lg shadow-cyan-500/30"
                                                        : ""
                                                    }`}
                                            >
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-2xl">{skill.icon}</span>
                                                        <span className="font-semibold text-white group-hover/skill:text-cyan-300 transition-colors">
                                                            {skill.name}
                                                        </span>
                                                    </div>
                                                    <span className="text-sm font-bold text-cyan-400 group-hover/skill:text-cyan-300">
                                                        {skill.level}%
                                                    </span>
                                                </div>

                                                <div className="w-full h-2 bg-slate-500 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full bg-linear-to-r from-cyan-400 to-purple-600 rounded-full transition-all duration-1000 ease-out ${hoveredTech === `${idx}-${skillIdx}`
                                                                ? "w-full shadow-lg shadow-cyan-400/50"
                                                                : "w-0"
                                                            }`}
                                                        style={{
                                                            width:
                                                                hoveredTech === `${idx}-${skillIdx}`
                                                                    ? `${skill.level}%`
                                                                    : "0%",
                                                        }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-20 max-w-6xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { number: "20+", label: "Technologies", icon: "🎓" },
                        { number: "90%", label: "Expertise", icon: "⭐" },
                        { number: "5+", label: "Frameworks", icon: "🚀" },
                        { number: "100%", label: "Dedication", icon: "💪" },
                    ].map((stat, idx) => (
                        <div
                            key={idx}
                            className="group text-center p-6 rounded-xl bg-linear-to-br from-slate-800 to-slate-700 border border-slate-600 hover:border-cyan-400 hover:bg-linear-to-br hover:from-slate-700 hover:to-slate-600 transition-all duration-500 transform hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/20"
                        >
                            <div className="text-4xl mb-2 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">
                                {stat.icon}
                            </div>
                            <div className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-600 mb-2">
                                {stat.number}
                            </div>
                            <div className="text-slate-400 group-hover:text-slate-300 transition-colors">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Techstack;