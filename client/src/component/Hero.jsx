import TypingText from "./TypeText";

export default function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center text-white bg-linear-to-r from-[#1d1f23] via-[#181a1f] to-[#1d1f23] pt-20"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-16 w-full">
                <div className="grid md:grid-cols-2 items-center gap-12">

                    <div className="max-w-lg text-center md:text-left mx-auto md:mx-0">
                        <TypingText />

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold mt-6 leading-tight">
                            Talk is cheap.
                            <br />
                            <span className="text-gray-400">
                                Show me the code
                            </span>
                        </h1>

                        <p className="text-gray-500 mt-6 text-sm sm:text-base">
                            I design and build scalable web applications
                            using modern technologies.
                        </p>

                        <button className="mt-6 border border-green-400 text-green-400 px-6 py-2 rounded hover:bg-green-400 hover:text-black transition">
                            LET’S CHAT!
                        </button>

                        <div className="flex justify-center md:justify-start gap-10 sm:gap-16 mt-12 text-gray-300">
                            <div>
                                <p className="text-2xl sm:text-3xl font-semibold">
                                    Fresher
                                </p>
                                <p className="text-xs text-gray-500 tracking-widest mt-1">
                                    READY TO WORK
                                </p>
                            </div>
                            <div>
                                <p className="text-2xl sm:text-3xl font-semibold">
                                    5
                                </p>
                                <p className="text-xs text-gray-500 tracking-widest mt-1">
                                    PROJECTS COMPLETED
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="relative flex justify-center items-end h-80 sm:h-105 md:h-130 mt-10 md:mt-0">

                        <div className="absolute w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 bg-[#202329] rounded-full"></div>

                        <div className="absolute w-64 h-64 sm:w-80 sm:h-80 md:w-130 md:h-130 border border-[#2a2d33] rounded-full"></div>

                        <div className="absolute top-6 md:top-10 left-1/2 -translate-x-1/2 bg-[#2a2d33] p-2 sm:p-3 md:p-4 rounded-full shadow-lg">
                            <img
                                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                                className="w-5 sm:w-7 md:w-10"
                                alt="React"
                            />
                        </div>

                        <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 bg-[#2a2d33] p-2 sm:p-3 md:p-4 rounded-full shadow-lg">
                            <img
                                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
                                className="w-5 sm:w-7 md:w-10"
                                alt="JavaScript"
                            />
                        </div>

                        <div className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 bg-[#2a2d33] p-2 sm:p-3 rounded-full shadow-lg">
                            <img
                                src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
                                className="w-4 sm:w-6 md:w-8"
                                alt="Java"
                            />
                        </div>

                        <img
                            src="/MyProfile.png"
                            alt="Developer"
                            className="relative z-10 w-52 sm:w-72 md:w-130 object-contain"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
