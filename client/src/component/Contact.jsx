import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: ""
    });

    const [focusedField, setFocusedField] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const contactMethods = [
        {
            id: 1,
            icon: Mail,
            title: "Email",
            subtitle: "Drop us an email anytime",
            content: "matheshm2909@gmail.com",
            link: "mailto:matheshm2909@gmail.com",
            gradient: "from-cyan-500 to-blue-500"
        },
        {
            id: 2,
            icon: Phone,
            title: "Phone",
            subtitle: "Call us any time",
            content: "+91 7305294524",
            link: "tel:+917305294524",
            gradient: "from-green-500 to-emerald-500"
        },
        {
            id: 3,
            icon: MapPin,
            title: "Address",
            subtitle: "Visit us in person",
            content: "Madhurapuri, Theni - 625523",
            link: "#",
            gradient: "from-purple-500 to-pink-500"
        }
    ];

    return (
        <section id="contact" className="relative min-h-screen bg-linear-to-br from-[#0f1216] via-[#1a1f26] to-[#0f1216] text-white pt-20 pb-20 px-4 overflow-hidden">

            <div className="absolute top-0 left-0 w-96 h-96 bg-linear-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-linear-to-tl from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>

            <div className="max-w-7xl mx-auto relative z-10">

                <div className="text-center mb-20">
                    <div className="inline-block mb-4">
                        <span className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/30 text-cyan-400 text-sm font-semibold animate-pulse">
                            📞 Get In Touch
                        </span>
                    </div>

                    <h2 className="text-5xl sm:text-6xl font-bold mb-6 relative">
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 via-cyan-400 to-green-400 animate-pulse">
                            Let's Start a Conversation
                        </span>
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-40 h-1 bg-linear-to-r from-green-400 to-cyan-400 rounded-full blur-sm"></div>
                    </h2>

                    <p className="text-gray-300 mt-16 max-w-2xl mx-auto text-lg leading-relaxed">
                        Have a project in mind or just want to say hello? I'd love to hear from you. 
                        <span className="text-green-400 font-semibold"> Let's build something amazing together!</span>
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Contact Form */}
                    <div className="group relative animate-slideInLeft" style={{ animation: "slideIn 0.8s ease-out" }}>
                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-linear-to-r from-cyan-500/20 to-green-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>

                        {/* Form Container */}
                        <div className="relative bg-linear-to-br from-[#1a1f26] to-[#0f1216] rounded-2xl p-8 sm:p-10 border border-[#242a31] group-hover:border-cyan-400/30 transition-all duration-300">

                            <h3 className="text-2xl font-bold mb-8 text-gray-100">Send me a message</h3>

                            <form className="space-y-6">
                                {/* Name Fields */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="group/input">
                                        <label className="text-sm text-gray-400 group-focus-within/input:text-cyan-400 transition-colors">
                                            First Name
                                        </label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            onFocus={() => setFocusedField("firstName")}
                                            onBlur={() => setFocusedField(null)}
                                            placeholder="John"
                                            className="w-full mt-2 px-4 py-3 rounded-lg bg-gray-900/50 border border-gray-700 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-transparent transition-all duration-300 hover:border-gray-600"
                                        />
                                    </div>

                                    <div className="group/input">
                                        <label className="text-sm text-gray-400 group-focus-within/input:text-cyan-400 transition-colors">
                                            Last Name
                                        </label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            onFocus={() => setFocusedField("lastName")}
                                            onBlur={() => setFocusedField(null)}
                                            placeholder="Doe"
                                            className="w-full mt-2 px-4 py-3 rounded-lg bg-gray-900/50 border border-gray-700 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-transparent transition-all duration-300 hover:border-gray-600"
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="group/input">
                                    <label className="text-sm text-gray-400 group-focus-within/input:text-cyan-400 transition-colors">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField("email")}
                                        onBlur={() => setFocusedField(null)}
                                        placeholder="you@company.com"
                                        className="w-full mt-2 px-4 py-3 rounded-lg bg-gray-900/50 border border-gray-700 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-transparent transition-all duration-300 hover:border-gray-600"
                                    />
                                </div>

                                {/* Phone */}
                                <div className="group/input">
                                    <label className="text-sm text-gray-400 group-focus-within/input:text-cyan-400 transition-colors">
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField("phone")}
                                        onBlur={() => setFocusedField(null)}
                                        placeholder="+91 9876543210"
                                        className="w-full mt-2 px-4 py-3 rounded-lg bg-gray-900/50 border border-gray-700 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-transparent transition-all duration-300 hover:border-gray-600"
                                    />
                                </div>

                                {/* Message */}
                                <div className="group/input">
                                    <label className="text-sm text-gray-400 group-focus-within/input:text-cyan-400 transition-colors">
                                        Message
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField("message")}
                                        onBlur={() => setFocusedField(null)}
                                        rows="5"
                                        placeholder="Tell me about your project..."
                                        className="w-full mt-2 px-4 py-3 rounded-lg bg-gray-900/50 border border-gray-700 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-transparent transition-all duration-300 hover:border-gray-600 resize-none"
                                    ></textarea>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="w-full relative group/btn px-8 py-4 text-lg font-semibold overflow-hidden rounded-lg bg-linear-to-r from-cyan-500 to-green-500 text-black shadow-lg shadow-cyan-500/50 hover:shadow-xl hover:shadow-cyan-400/70 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                                >
                                    <span className="absolute inset-0 bg-linear-to-r from-transparent via-white to-transparent opacity-0 group-hover/btn:opacity-30 -translate-x-full group-hover/btn:translate-x-full transition-all duration-500"></span>
                                    <span className="relative flex items-center gap-2">
                                        Send Message
                                        <Send size={18} />
                                    </span>
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Contact Info Cards */}
                    <div className="space-y-6" style={{ animation: "slideIn 0.8s ease-out 0.1s both" }}>
                        {contactMethods.map((method) => {
                            const Icon = method.icon;
                            return (
                                <a
                                    key={method.id}
                                    href={method.link}
                                    className="group relative block"
                                >
                                    {/* Glow effect */}
                                    <div className={`absolute inset-0 bg-linear-to-r ${method.gradient} rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-lg`}></div>

                                    {/* Card */}
                                    <div className="relative bg-linear-to-br from-[#1a1f26] to-[#0f1216] rounded-xl p-8 border border-[#242a31] group-hover:border-gray-600 transition-all duration-300 transform group-hover:scale-105 group-hover:-translate-y-1">

                                        <div className="flex items-start gap-4">
                                            {/* Icon */}
                                            <div className={`p-4 rounded-lg bg-linear-to-r ${method.gradient} bg-opacity-10 group-hover:bg-opacity-20 transition-all duration-300`}>
                                                <Icon className={`text-transparent bg-clip-text bg-linear-to-r ${method.gradient} w-6 h-6`} />
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold text-gray-100 group-hover:text-green-400 transition-colors duration-300">
                                                    {method.title}
                                                </h3>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    {method.subtitle}
                                                </p>
                                                <p className="text-gray-300 mt-3 font-semibold">
                                                    {method.content}
                                                </p>
                                            </div>

                                            {/* Arrow */}
                                            <div className="text-gray-600 group-hover:text-green-400 transition-colors duration-300 transform group-hover:translate-x-1">
                                                →
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            );
                        })}

                        {/* Social Links */}
                        <div className="pt-8 border-t border-gray-800">
                            <p className="text-gray-400 mb-4 text-sm font-semibold">Connect with me</p>
                            <div className="flex gap-4">
                                <a
                                    href="https://github.com/Mathesh-299"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group p-4 rounded-lg bg-gray-900/50 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:bg-gray-900/80 hover:scale-110"
                                >
                                    <Github size={24} className="text-gray-400 group-hover:text-slate-300 transition-colors" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/matheshm29/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group p-4 rounded-lg bg-gray-900/50 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:bg-gray-900/80 hover:scale-110"
                                >
                                    <Linkedin size={24} className="text-gray-400 group-hover:text-cyan-400 transition-colors" />
                                </a>
                                <a
                                    href="mailto:matheshm2909@gmail.com"
                                    className="group p-4 rounded-lg bg-gray-900/50 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:bg-gray-900/80 hover:scale-110"
                                >
                                    <Mail size={24} className="text-gray-400 group-hover:text-green-400 transition-colors" />
                                </a>
                            </div>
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
