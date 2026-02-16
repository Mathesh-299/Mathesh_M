import { Award, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export default function TypingText() {
    const roles = [
        {
            role: "Mathesh M",
            emoji: "👨‍💼",
            color: "from-blue-500 to-cyan-500",
            experience: "Fresher",
            description: "Aspiring Full-Stack Developer",
            skills: ["React", "JavaScript", "Web Basics"],
            achievements: 6,
            projects: 3,
            status: "Learning Phase"
        },
        {
            role: "ReactJS Developer",
            emoji: "⚛️",
            color: "from-cyan-500 to-green-500",
            experience: "5+ Months",
            description: "Frontend development & component building",
            skills: ["React Hooks", "JSX", "Responsive Design"],
            achievements: 5,
            projects: 6,
            status: "Primary Focus"
        },
        {
            role: "BackEnd Developer",
            emoji: "🔧",
            color: "from-green-500 to-emerald-500",
            experience: "4+ Months",
            description: "Server-side development & APIs",
            skills: ["Node.js", "Express.js", "MongoDB"],
            achievements: 4,
            projects: 3,
            status: "Learning"
        },
        {
            role: "Full-Stack Developer",
            emoji: "💻",
            color: "from-purple-500 to-pink-500",
            experience: "6+ Months",
            description: "End-to-end application development",
            skills: ["MERN Stack", "REST APIs", "HTML/CSS"],
            achievements: 6,
            projects: 2,
            status: "Growth Goal"
        },
        {
            role: "Web Developer",
            emoji: "🌐",
            color: "from-orange-500 to-red-500",
            experience: "5+ Months",
            description: "UI & interactive web experiences",
            skills: ["Tailwind CSS", "JavaScript", "Git/GitHub"],
            achievements: 5,
            projects: 2,
            status: "Developing"
        }
    ];

    const [text, setText] = useState("");
    const [roleIndex, setRoleIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isWaiting, setIsWaiting] = useState(false);
    const [isAutoPlay, setIsAutoPlay] = useState(true);
    const [showDetails, setShowDetails] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);

    const currentRole = useMemo(() => roles[roleIndex], [roleIndex, roles]);
    const displayText = currentRole.role;

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowRight') handleNextRole();
            if (e.key === 'ArrowLeft') handlePrevRole();
            if (e.key === ' ') {
                e.preventDefault();
                setIsAutoPlay(!isAutoPlay);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isAutoPlay]);

    useEffect(() => {
        if (isWaiting || !isAutoPlay) return;

        const speed = isDeleting ? 40 : 80;
        let newText = "";

        if (isDeleting) {
            newText = displayText.substring(0, text.length - 1);
        } else {
            newText = displayText.substring(0, text.length + 1);
        }

        const timer = setTimeout(() => {
            setText(newText);

            if (!isDeleting && newText === displayText) {
                setIsWaiting(true);
                setTimeout(() => {
                    setIsDeleting(true);
                    setIsWaiting(false);
                }, 2000);
            }

            if (isDeleting && newText === "") {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % roles.length);
                setIsWaiting(false);
            }
        }, speed);

        return () => clearTimeout(timer);
    }, [text, isDeleting, displayText, isWaiting, isAutoPlay, roles]);

    const handleSkipRole = () => {
        setText("");
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setIsWaiting(false);
    };

    const handlePrevRole = () => {
        setText("");
        setIsDeleting(false);
        setRoleIndex((prev) => (prev - 1 + roles.length) % roles.length);
        setIsWaiting(false);
    };

    const handleNextRole = () => {
        handleSkipRole();
    };

    const handleSelectRole = (idx) => {
        setRoleIndex(idx);
        setText("");
        setIsDeleting(false);
        setIsWaiting(false);
    };

    const handleReset = () => {
        setRoleIndex(0);
        setText("");
        setIsDeleting(false);
        setIsWaiting(false);
    };

    const progressPercent = ((roleIndex + 1) / roles.length) * 100;
    const totalSkills = roles.reduce((sum, r) => sum + r.skills.length, 0);
    const totalProjects = roles.reduce((sum, r) => sum + r.projects, 0);
    const totalAchievements = roles.reduce((sum, r) => sum + r.achievements, 0);

    return (
        <div className="relative w-full inline-block group">
            {/* Animated background layer */}
            <div className="absolute -inset-4 bg-linear-to-br from-blue-500/10 via-cyan-500/10 to-green-500/10 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="absolute -inset-3 bg-linear-to-r from-cyan-500/20 to-green-500/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>

            {/* Main container with glass effect */}
            <div className="relative bg-linear-to-br from-[#0f1216]/80 to-[#1a1f26]/80 backdrop-blur-xl rounded-2xl p-8 border border-cyan-400/20 shadow-2xl shadow-cyan-500/10">

                {/* Header with stats */}
                <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <span className="text-5xl animate-bounce" style={{ animationDelay: "0s" }}>
                                {currentRole.emoji}
                            </span>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0f1216] animate-pulse"></div>
                        </div>
                        <div>
                            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                                {currentRole.status}
                            </span>
                            <p className="text-gray-400 text-sm mt-1">{currentRole.description}</p>
                            <p className="text-gray-500 text-xs mt-0.5">📅 {currentRole.experience}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-green-400">
                            {roleIndex + 1}/{roles.length}
                        </div>
                    </div>
                </div>

                {/* Typing display with enhanced styling */}
                <div className={`relative group/typing bg-linear-to-r ${currentRole.color} bg-opacity-10 backdrop-blur-md rounded-xl p-6 mb-6 border border-opacity-30 ${currentRole.color.includes('blue') ? 'border-blue-400' : currentRole.color.includes('green') ? 'border-green-400' : 'border-purple-400'} overflow-hidden transition-all duration-500 hover:border-opacity-50`}>
                    
                    {/* Animated background shine */}
                    <div className={`absolute inset-0 bg-linear-to-r ${currentRole.color} opacity-5 animate-pulse`}></div>

                    {/* Typing text content */}
                    <div className="relative">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Currently</span>
                            {isAutoPlay && <span className="inline-flex gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span></span>}
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-4xl font-black text-transparent bg-clip-text bg-linear-to-r from-cyan-300 via-green-300 to-emerald-300 animate-pulse">
                                {text}
                            </span>
                            {!isWaiting && (
                                <span className={`inline-block w-1 h-8 bg-linear-to-b ${currentRole.color} rounded-full animate-pulse shadow-lg shadow-cyan-500/50`}></span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Progress bar with gradient */}
                <div className="mb-6">
                    <div className="flex justify-between mb-2">
                        <span className="text-xs text-gray-500 font-semibold">Progress</span>
                        <span className="text-xs text-cyan-400 font-bold">{Math.round(progressPercent)}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800/50 rounded-full overflow-hidden border border-gray-700/50">
                        <div
                            className={`h-full bg-linear-to-r ${currentRole.color} transition-all duration-700 shadow-lg shadow-cyan-500/50`}
                            style={{ width: `${progressPercent}%` }}
                        ></div>
                    </div>
                </div>

                {/* Enhanced Skills display */}
                <div className="mb-6 pb-6 border-b border-gray-700/50">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap size={16} className="text-yellow-400" />
                        <span className="text-sm font-bold text-gray-300">Tech Stack</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {currentRole.skills.map((skill, idx) => (
                            <span
                                key={idx}
                                className={`text-xs px-3 py-1.5 rounded-lg bg-linear-to-r ${currentRole.color} bg-opacity-20 text-transparent bg-clip-text font-semibold border border-gray-700/50 hover:border-cyan-400/50 transition-all cursor-default`}
                            >
                                ✓ {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-gray-700/50">
                    <div className="relative group/stat">
                        <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-blue-500/20 rounded-lg opacity-0 group-hover/stat:opacity-100 transition-opacity duration-300"></div>
                        <div className="relative bg-gray-900/50 rounded-lg p-3 border border-gray-700/50 text-center">
                            <div className="text-2xl font-bold text-cyan-400">{currentRole.projects}</div>
                            <div className="text-xs text-gray-500 mt-1">Projects</div>
                        </div>
                    </div>
                    <div className="relative group/stat">
                        <div className="absolute inset-0 bg-linear-to-r from-green-500/20 to-emerald-500/20 rounded-lg opacity-0 group-hover/stat:opacity-100 transition-opacity duration-300"></div>
                        <div className="relative bg-gray-900/50 rounded-lg p-3 border border-gray-700/50 text-center">
                            <div className="text-2xl font-bold text-green-400">{currentRole.achievements}</div>
                            <div className="text-xs text-gray-500 mt-1">Achievements</div>
                        </div>
                    </div>
                    <div className="relative group/stat">
                        <div className="absolute inset-0 bg-linear-to-r from-purple-500/20 to-pink-500/20 rounded-lg opacity-0 group-hover/stat:opacity-100 transition-opacity duration-300"></div>
                        <div className="relative bg-gray-900/50 rounded-lg p-3 border border-gray-700/50 text-center">
                            <div className="text-2xl font-bold text-purple-400">{currentRole.skills.length}</div>
                            <div className="text-xs text-gray-500 mt-1">Tech Stack</div>
                        </div>
                    </div>
                </div>

                {/* Control buttons */}
                <div className="flex items-center justify-between gap-2 mb-6 pb-6 border-b border-gray-700/50">
                    <div className="flex gap-2">
                        <button
                            onClick={handlePrevRole}
                            className="p-2.5 rounded-lg bg-gray-900/50 border border-gray-700 hover:border-cyan-400 hover:bg-gray-800/80 transition-all duration-200 group/btn"
                            title="Previous Role (← Arrow)"
                        >
                            <ChevronLeft size={16} className="text-gray-400 group-hover/btn:text-cyan-400 transition-colors" />
                        </button>
                        <button
                            onClick={() => setIsAutoPlay(!isAutoPlay)}
                            className="p-2.5 rounded-lg bg-gray-900/50 border border-gray-700 hover:border-cyan-400 hover:bg-gray-800/80 transition-all duration-200 group/btn"
                            title="Play/Pause (Space)"
                        >
                            {isAutoPlay ? (
                                <Pause size={16} className="text-gray-400 group-hover/btn:text-cyan-400 transition-colors" />
                            ) : (
                                <Play size={16} className="text-gray-400 group-hover/btn:text-cyan-400 transition-colors" />
                            )}
                        </button>
                        <button
                            onClick={handleNextRole}
                            className="p-2.5 rounded-lg bg-gray-900/50 border border-gray-700 hover:border-cyan-400 hover:bg-gray-800/80 transition-all duration-200 group/btn"
                            title="Next Role (→ Arrow)"
                        >
                            <ChevronRight size={16} className="text-gray-400 group-hover/btn:text-cyan-400 transition-colors" />
                        </button>
                        <button
                            onClick={handleReset}
                            className="p-2.5 rounded-lg bg-gray-900/50 border border-gray-700 hover:border-cyan-400 hover:bg-gray-800/80 transition-all duration-200 group/btn"
                            title="Reset"
                        >
                            <RotateCcw size={16} className="text-gray-400 group-hover/btn:text-cyan-400 transition-colors" />
                        </button>
                    </div>
                    <button
                        onClick={() => setShowDetails(!showDetails)}
                        className="px-3 py-2 rounded-lg bg-linear-to-r from-cyan-500/30 to-green-500/30 border border-cyan-400/50 hover:border-cyan-400 text-xs font-semibold text-cyan-300 transition-all hover:scale-105"
                    >
                        {showDetails ? '✕ Hide' : '📊 Details'}
                    </button>
                </div>

                {/* Role badges with better styling */}
                <div className="mb-4">
                    <span className="text-xs text-gray-500 font-semibold uppercase">All Roles</span>
                    <div className="flex gap-2 flex-wrap mt-2">
                        {roles.map((r, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleSelectRole(idx)}
                                className={`relative group/badge text-xs px-3.5 py-2 rounded-lg font-semibold transition-all duration-300 border ${
                                    idx === roleIndex
                                        ? `bg-linear-to-r ${currentRole.color} text-white border-current shadow-lg shadow-cyan-500/30 scale-105`
                                        : 'bg-gray-900/50 border-gray-700 text-gray-400 hover:border-gray-600 hover:bg-gray-800/60'
                                }`}
                            >
                                <span className="flex items-center gap-1.5">
                                    <span>{r.emoji}</span>
                                    <span className="hidden sm:inline">{r.role.split(' ')[0]}</span>
                                </span>
                                {idx === roleIndex && <span className="ml-1">✓</span>}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Expandable details section */}
                {showDetails && (
                    <div className="mt-6 p-4 rounded-lg bg-gray-900/50 border border-gray-700/50 animate-slideDown">
                        <h3 className="text-sm font-bold text-gray-300 mb-3 flex items-center gap-2">
                            <Award size={16} className="text-yellow-400" />
                            Summary
                        </h3>
                        <div className="space-y-2 text-sm text-gray-400">
                            <p><span className="text-cyan-400 font-semibold">Status:</span> {currentRole.status}</p>
                            <p><span className="text-cyan-400 font-semibold">Experience:</span> {currentRole.experience}</p>
                            <p><span className="text-cyan-400 font-semibold">Description:</span> {currentRole.description}</p>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-700/50">
                            <div className="text-xs text-gray-500 mb-2 font-semibold">Overall Stats</div>
                            <div className="grid grid-cols-3 gap-2 text-xs">
                                <div className="bg-gray-800/50 rounded p-2 text-center">
                                    <div className="font-bold text-cyan-400">{totalProjects}</div>
                                    <div className="text-gray-500">Total Projects</div>
                                </div>
                                <div className="bg-gray-800/50 rounded p-2 text-center">
                                    <div className="font-bold text-green-400">{totalAchievements}</div>
                                    <div className="text-gray-500">Achievements</div>
                                </div>
                                <div className="bg-gray-800/50 rounded p-2 text-center">
                                    <div className="font-bold text-purple-400">{totalSkills}</div>
                                    <div className="text-gray-500">Total Skills</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Keyboard shortcuts hint */}
                <div className="mt-4 text-xs text-gray-600 text-center">
                    💡 <span className="text-gray-500">Use </span>
                    <span className="font-semibold text-gray-400">← → Arrows</span>
                    <span className="text-gray-500"> to navigate • </span>
                    <span className="font-semibold text-gray-400">Space</span>
                    <span className="text-gray-500"> to play/pause</span>
                </div>
            </div>

            <style>{`
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes textGlow {
                    0%, 100% {
                        filter: drop-shadow(0 0 8px rgba(34, 197, 94, 0.4));
                    }
                    50% {
                        filter: drop-shadow(0 0 16px rgba(34, 197, 94, 0.8));
                    }
                }

                .animate-slideDown {
                    animation: slideDown 0.3s ease-out;
                }
            `}</style>
        </div>
    );
}
