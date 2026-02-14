import { Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
export default function Navbar() {
    const [open, setOpen] = useState(false);

    const navItems = [
        { name: "< Services >", id: "services" },
        { name: "Works", id: "portfolio" },
        { name: "Notes", id: "about" },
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
        <nav className="fixed top-0 left-0 w-full z-50 bg-[#1f2227]">

            <div className="max-w-7xl mx-auto px-6 md:px-16">
                <div className="flex items-center justify-between h-20">

                    <button
                        onClick={() => scrollToSection("home")}
                        className="text-white text-lg font-bold"
                    >
                        Mathesh M
                    </button>

                    <div className="hidden md:flex items-center gap-10 text-gray-300">
                        {navItems.map((item, index) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className={`transition ${index === 0
                                    ? "text-green-400 font-medium"
                                    : "hover:text-green-400"
                                    }`}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-6 text-gray-300">

                        <a
                            href="https://www.linkedin.com/in/your-profile"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-green-400 transition"
                        >
                            <Linkedin size={18} />
                        </a>

                        <a
                            href="https://github.com/your-username"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-green-400 transition"
                        >
                            <Github size={18} />
                        </a>

                        <a
                            href="mailto:yourmail@example.com"
                            className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 hover:bg-green-500/30 transition"
                        >
                            <Mail size={16} />
                        </a>

                    </div>

                    <button
                        className="md:hidden text-white text-2xl"
                        onClick={() => setOpen(!open)}
                    >
                        ☰
                    </button>
                </div>

                {open && (
                    <div className="md:hidden bg-[#2a2d33] border-t border-gray-700">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="block w-full text-left px-6 py-4 text-gray-300 hover:text-green-400"
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
}
