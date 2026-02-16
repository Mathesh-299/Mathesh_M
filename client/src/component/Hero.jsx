import { useEffect, useState } from "react";
import TypingText from "./TypeText";

export default function Hero() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section
            id="home"
            className="min-h-screen flex items-center text-white bg-linear-to-r from-[#1d1f23] via-[#181a1f] to-[#1d1f23] pt-40 relative overflow-hidden pb-20"
        >
            <div className="absolute top-0 left-0 w-96 h-96 bg-linear-to-br from-green-500/10 to-transparent rounded-full blur-3xl mix-blend-screen animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-linear-to-tl from-blue-500/10 to-transparent rounded-full blur-3xl mix-blend-screen animate-pulse"></div>
            <div className="max-w-7xl mx-auto px-6 md:px-16 w-full relative z-10">
                {/* Typing Text - Full Width Top */}
                <div className="grid md:grid-cols-2 items-center gap-12 md:gap-20 pb-10">

                    <div className="order-2 md:order-1 max-w-lg text-center md:text-left mx-auto md:mx-0">
                        <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                            <span className="block mb-2 text-transparent bg-clip-text bg-linear-to-r from-green-400 via-cyan-400 to-blue-500 animate-pulse">
                                Talk is cheap.
                            </span>
                            <br />
                            <span className="block text-transparent bg-clip-text bg-linear-to-r from-gray-300 to-gray-500 hover:from-green-300 hover:to-cyan-400 transition-all duration-500">
                                Show me the code
                            </span>
                        </h1>

                        <p className={`text-gray-400 mt-8 text-sm sm:text-base leading-relaxed transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                            Full-stack developer crafting scalable web applications with modern technologies.
                            <span className="block mt-2 text-green-400/70">Building the future, one line of code at a time.</span>
                        </p>

                        <div className={`mt-10 transition-all duration-1000 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>

                            <a href="#contact">
                                <button className="relative group px-8 py-3 text-lg font-semibold overflow-hidden rounded-lg bg-linear-to-r from-green-500 to-cyan-500 text-black shadow-lg shadow-green-500/50 hover:shadow-xl hover:shadow-green-400/70 transition-all duration-300 transform hover:scale-105 active:scale-95">
                                    <span className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 -translate-x-full group-hover:translate-x-full transition-all duration-500"></span>
                                    <span className="relative flex items-center gap-2">
                                        Let's Chat!
                                        <span className="inline-block animate-bounce">💬</span>
                                    </span>
                                </button>
                            </a>

                            <a href="#projects">
                                <button className="ml-4 px-8 py-3 text-lg font-semibold border-2 border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-black transition-all duration-300 transform hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-cyan-400/50">
                                    View My Work
                                </button>
                            </a>

                        </div>


                        <div className={`flex flex-col sm:flex-row justify-center md:justify-start gap-8 sm:gap-12 mt-16 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                            <div className="group cursor-pointer">
                                <div className="relative h-16 flex items-center justify-center mb-2">
                                    <p className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-green-400 to-cyan-400 group-hover:scale-110 transition-transform duration-300">
                                        Fresher
                                    </p>
                                    <div className="absolute inset-0 bg-linear-to-r from-green-400/0 to-cyan-400/0 group-hover:from-green-400/10 group-hover:to-cyan-400/10 blur-lg rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>
                                <p className="text-xs text-gray-400 tracking-widest font-semibold group-hover:text-green-400 transition-colors">
                                    ✨ READY TO WORK
                                </p>
                            </div>

                            <div className="group cursor-pointer">
                                <div className="relative h-16 flex items-center justify-center mb-2">
                                    <p className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500 group-hover:scale-110 transition-transform duration-300">
                                        5+
                                    </p>
                                    <div className="absolute inset-0 bg-linear-to-r from-cyan-400/0 to-blue-500/0 group-hover:from-cyan-400/10 group-hover:to-blue-500/10 blur-lg rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>
                                <p className="text-xs text-gray-400 tracking-widest font-semibold group-hover:text-cyan-400 transition-colors">
                                    🚀 PROJECTS DELIVERED
                                </p>
                            </div>

                            <div className="group cursor-pointer">
                                <div className="relative h-16 flex items-center justify-center mb-2">
                                    <p className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-500 group-hover:scale-110 transition-transform duration-300">
                                        20+
                                    </p>
                                    <div className="absolute inset-0 bg-linear-to-r from-blue-400/0 to-purple-500/0 group-hover:from-blue-400/10 group-hover:to-purple-500/10 blur-lg rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>
                                <p className="text-xs text-gray-400 tracking-widest font-semibold group-hover:text-blue-400 transition-colors">
                                    🛠️ TECH SKILLS
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className={`order-1 md:order-2 relative flex justify-center items-end h-88 sm:h-112 md:h-128 mt-10 md:mt-0 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>

                        <div className="absolute w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-linear-to-br from-green-500/20 via-cyan-500/10 to-transparent rounded-full blur-3xl opacity-60 animate-pulse"></div>

                        <div className="absolute w-64 h-64 sm:w-80 sm:h-80 md:w-lg md:h-128 border-2 border-cyan-400/20 rounded-full animate-spin" style={{ animationDuration: "20s" }}></div>

                        <div className="absolute top-6 md:top-10 left-1/2 -translate-x-1/2 group">
                            <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-cyan-500 rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                            <div className="relative bg-linear-to-br from-[#2a2d33] to-[#1a1d23] p-3 md:p-4 rounded-full shadow-lg backdrop-blur border border-cyan-400/20 group-hover:border-cyan-400/60 transition-all duration-300 transform group-hover:scale-110 group-hover:-translate-y-2 animate-bounce" style={{ animationDelay: "0s" }}>
                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                                    className="w-6 md:w-10 filter group-hover:brightness-150 transition-all duration-300"
                                    alt="React"
                                />
                            </div>
                        </div>

                        <div className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 group">
                            <div className="absolute inset-0 bg-linear-to-r from-yellow-500 to-orange-500 rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                            <div className="relative bg-linear-to-br from-[#2a2d33] to-[#1a1d23] p-3 md:p-4 rounded-full shadow-lg backdrop-blur border border-yellow-400/20 group-hover:border-yellow-400/60 transition-all duration-300 transform group-hover:scale-110 group-hover:translate-x-2 animate-bounce" style={{ animationDelay: "0.2s" }}>
                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
                                    className="w-6 md:w-10 filter group-hover:brightness-150 transition-all duration-300"
                                    alt="JavaScript"
                                />
                            </div>
                        </div>

                        <div className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 group">
                            <div className="absolute inset-0 bg-linear-to-r from-orange-600 to-red-600 rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
                            <div className="relative bg-linear-to-br from-[#2a2d33] to-[#1a1d23] p-3 md:p-4 rounded-full shadow-lg backdrop-blur border border-orange-400/20 group-hover:border-orange-400/60 transition-all duration-300 transform group-hover:scale-110 group-hover:-translate-x-2 animate-bounce" style={{ animationDelay: "0.4s" }}>
                                <img
                                    src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
                                    className="w-5 md:w-8 filter group-hover:brightness-150 transition-all duration-300"
                                    alt="Java"
                                />
                            </div>
                        </div>

                        <img
                            src="/MySelf.png"
                            alt="Developer"
                            className="relative z-10 w-56 sm:w-72 md:w-96 object-contain drop-shadow-2xl filter hover:brightness-110 transition-all duration-300"
                        />

                        <div className="absolute inset-0 w-56 sm:w-72 md:w-96 bg-linear-to-t from-green-500/20 to-transparent rounded-full blur-2xl z-0 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                </div>

                <div className={`mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                    <div className="flex justify-center">
                        <TypingText />
                    </div>
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center p-2">
                    <span className="w-1 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                </div>
            </div>
        </section>
    );
}
