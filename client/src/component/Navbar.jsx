import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { name: "< Services >", id: "services" },
        { name: "Works", id: "projects" },
        { name: "Tech Skills", id: "techstack" },
        { name: "Contacts", id: "contact" },
    ];

    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
            setOpen(false);
        }
    };

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
            scrolled 
                ? "bg-[#1f2227]/95 backdrop-blur-md border-b border-cyan-400/10 shadow-lg shadow-cyan-500/5" 
                : "bg-[#1f2227]/80 backdrop-blur-sm"
        }`}>

            <div className="max-w-7xl mx-auto px-6 md:px-16">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <button
                        onClick={() => scrollToSection("home")}
                        className="text-xl font-bold transition-all duration-300 group relative"
                    >
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-cyan-400 group-hover:from-cyan-400 group-hover:to-green-400 transition-all duration-300">
                            Mathesh M
                        </span>
                        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-green-400 to-cyan-400 group-hover:w-full transition-all duration-300"></div>
                    </button>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-10 text-gray-300">
                        {navItems.map((item, index) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className={`relative px-3 py-2 transition-all duration-300 group ${
                                    index === 0
                                        ? "text-green-400 font-semibold"
                                        : "text-gray-300 hover:text-green-400"
                                }`}
                            >
                                {item.name}
                                <span className={`absolute bottom-0 left-0 h-1 bg-linear-to-r from-green-400 to-cyan-400 transition-all duration-300 ${
                                    index === 0 ? "w-full" : "w-0 group-hover:w-full"
                                }`}></span>
                            </button>
                        ))}
                    </div>

                    {/* Desktop Social Links */}
                    <div className="hidden md:flex items-center gap-6">

                        <a
                            href="https://www.linkedin.com/in/matheshm29/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative group p-2 rounded-lg transition-all duration-300"
                        >
                            <div className="absolute inset-0 bg-linear-to-r from-blue-500/20 to-cyan-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
                            <Linkedin size={20} className="relative text-gray-300 group-hover:text-cyan-400 transition-all duration-300 group-hover:scale-110" />
                        </a>

                        <a
                            href="https://github.com/Mathesh-299"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative group p-2 rounded-lg transition-all duration-300"
                        >
                            <div className="absolute inset-0 bg-linear-to-r from-gray-500/20 to-slate-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
                            <Github size={20} className="relative text-gray-300 group-hover:text-slate-300 transition-all duration-300 group-hover:scale-110" />
                        </a>

                        <a
                            href="mailto:matheshm2909@gmail.com"
                            className="relative group p-2 rounded-lg transition-all duration-300 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-linear-to-r from-green-500/30 to-cyan-500/30 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
                            <div className="relative w-8 h-8 rounded-full bg-green-500/20 border border-green-400/30 flex items-center justify-center group-hover:bg-green-500/40 group-hover:border-green-400/60 transition-all duration-300">
                                <Mail size={16} className="text-green-400 group-hover:scale-110 transition-transform duration-300" />
                            </div>
                        </a>

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-gray-700/50 transition-all duration-300 text-gray-300 hover:text-green-400"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {open && (
                    <div className="md:hidden bg-linear-to-b from-[#2a2d33] to-[#1f2227] border-t border-cyan-400/10 backdrop-blur-sm rounded-b-lg overflow-hidden animate-slideDown">
                        {navItems.map((item, idx) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className={`block w-full text-left px-6 py-4 transition-all duration-300 border-b border-gray-700/50 hover:bg-cyan-400/5 hover:text-green-400 ${
                                    idx === 0 ? "text-green-400 font-semibold" : "text-gray-300"
                                }`}
                            >
                                {item.name}
                            </button>
                        ))}
                        
                        {/* Mobile Social Links */}
                        <div className="px-6 py-4 flex gap-4 border-t border-gray-700/50 bg-gray-800/20">
                            <a
                                href="https://www.linkedin.com/in/matheshm29/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-blue-500/20 text-cyan-400 hover:bg-blue-500/30 transition-all duration-300"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href="https://github.com/Mathesh-299"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-gray-600/20 text-gray-300 hover:bg-gray-600/30 transition-all duration-300"
                            >
                                <Github size={18} />
                            </a>
                            <a
                                href="mailto:matheshm2909@gmail.com"
                                className="p-2 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-all duration-300"
                            >
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>
                )}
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
                .animate-slideDown {
                    animation: slideDown 0.3s ease-out;
                }
            `}</style>
        </nav>
    );
}
