import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-linear-to-r from-[#0f172a] via-[#111827] to-[#020617] text-gray-300 pt-20 pb-10 px-6 mt-24 border-t border-white/10 overflow-hidden">

            <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-500/10 blur-3xl rounded-full animate-pulse"></div>

            <div className="max-w-6xl mx-auto relative z-10">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

                    <div className="group">
                        <h3 className="text-3xl font-bold tracking-widest bg-linear-to-r from-cyan-400 to-green-400 text-transparent bg-clip-text mb-4 group-hover:scale-105 transition-transform duration-300">
                            Mathesh
                        </h3>
                        <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                            Full-stack developer crafting fast, scalable,
                            and modern web applications.
                        </p>
                        <div className="mt-4 w-16 h-1 bg-linear-to-r from-cyan-400 to-green-400 rounded-full group-hover:w-28 transition-all duration-500"></div>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6 uppercase tracking-wide">
                            Quick Links
                        </h4>
                        <ul className="flex flex-col gap-4">
                            {["Home", "Services", "Projects", "Contact"].map((item) => (
                                <li key={item}>
                                    <a
                                        href={`#${item.toLowerCase()}`}
                                        className="relative text-gray-400 text-sm hover:text-cyan-400 transition-all duration-300 group inline-block"
                                    >
                                        {item}
                                        <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6 uppercase tracking-wide">
                            Services
                        </h4>
                        <ul className="flex flex-col gap-4">
                            {["Web Development", "UI/UX Design", "API Development", "Deployment Support"].map((service) => (
                                <li key={service} className="group">
                                    <span className="text-gray-400 text-sm group-hover:text-green-400 transition-colors duration-300">
                                        {service}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold text-white mb-6 uppercase tracking-wide">
                            Connect
                        </h4>
                        <div className="flex gap-4">
                            <a
                                href="https://github.com/Mathesh-299"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative w-11 h-11 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 overflow-hidden transition"
                            >
                                <span className="absolute inset-0 bg-linear-to-r from-cyan-500 to-green-500 opacity-0 group-hover:opacity-20 transition"></span>
                                <Github size={18} className="group-hover:scale-110 transition" />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/matheshm29/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative w-11 h-11 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 overflow-hidden transition"
                            >
                                <span className="absolute inset-0 bg-linear-to-r from-cyan-500 to-green-500 opacity-0 group-hover:opacity-20 transition"></span>
                                <Linkedin size={18} className="group-hover:scale-110 transition" />
                            </a>

                            <a
                                href="mailto:matheshm2909@gmail.com"
                                className="group relative w-11 h-11 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 overflow-hidden transition"
                            >
                                <span className="absolute inset-0 bg-linear-to-r from-cyan-500 to-green-500 opacity-0 group-hover:opacity-20 transition"></span>
                                <Mail size={18} className="group-hover:scale-110 transition" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-linear-to-r from-transparent via-cyan-500/30 to-transparent my-10"></div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                    <p className="text-sm text-gray-500 hover:text-gray-300 transition">
                        © {currentYear} Mathesh. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        <a
                            href="#privacy"
                            className="text-sm text-gray-500 hover:text-cyan-400 transition-colors"
                        >
                            Privacy Policy
                        </a>
                        <a
                            href="#terms"
                            className="text-sm text-gray-500 hover:text-cyan-400 transition-colors"
                        >
                            Terms of Service
                        </a>

                        <a
                            href="#home"
                            className="group relative w-10 h-10 flex items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400 overflow-hidden"
                        >
                            <span className="absolute inset-0 bg-cyan-400 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full"></span>
                            <ArrowUp size={16} className="relative group-hover:text-black transition" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
