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

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const validate = () => {
        let newErrors = {};

        if (!formData.firstName.trim())
            newErrors.firstName = "First name is required";

        if (!formData.lastName.trim())
            newErrors.lastName = "Last name is required";

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Invalid email format";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s+/g, ""))) {
            newErrors.phone = "Enter valid 10 digit number";
        }

        if (!formData.message.trim())
            newErrors.message = "Message cannot be empty";

        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: "" }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setIsSubmitting(true);

        setTimeout(() => {
            setIsSubmitting(false);
            setSuccess(true);
            setFormData({
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                message: ""
            });

            setTimeout(() => setSuccess(false), 3000);
        }, 1500);
    };

    return (
        <section className="min-h-screen bg-[#0f1216] text-white pt-20 pb-20 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-green-400 to-cyan-400">
                        Let's Start a Conversation
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">

                    <div className="bg-[#1a1f26] p-8 rounded-2xl border border-gray-800 shadow-lg">
                        <form onSubmit={handleSubmit} className="space-y-6">

                            <div>
                                <input
                                    type="text"
                                    name="firstName"
                                    placeholder="First Name"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-cyan-400 outline-none"
                                />
                                {errors.firstName && (
                                    <p className="text-red-400 text-sm mt-1">{errors.firstName}</p>
                                )}
                            </div>

                            <div>
                                <input
                                    type="text"
                                    name="lastName"
                                    placeholder="Last Name"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-cyan-400 outline-none"
                                />
                                {errors.lastName && (
                                    <p className="text-red-400 text-sm mt-1">{errors.lastName}</p>
                                )}
                            </div>

                            <div>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-cyan-400 outline-none"
                                />
                                {errors.email && (
                                    <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                                )}
                            </div>

                            <div>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Phone (10 digits)"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-cyan-400 outline-none"
                                />
                                {errors.phone && (
                                    <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
                                )}
                            </div>

                            <div>
                                <textarea
                                    name="message"
                                    rows="4"
                                    placeholder="Your Message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-cyan-400 outline-none resize-none"
                                />
                                {errors.message && (
                                    <p className="text-red-400 text-sm mt-1">{errors.message}</p>
                                )}
                            </div>

                            {success && (
                                <p className="text-green-400 text-sm text-center">
                                    Message sent successfully!
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3 bg-linear-to-r from-cyan-500 to-green-500 text-black font-semibold rounded-lg hover:scale-105 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? "Sending..." : "Send Message"}
                                <Send size={18} />
                            </button>

                        </form>
                    </div>

                    <div className="space-y-6">
                        <div className="p-6 bg-[#1a1f26] rounded-xl border border-gray-800 flex items-center gap-4">
                            <Mail className="text-cyan-400" />
                            <div>
                                <h4 className="font-semibold">Email</h4>
                                <p className="text-gray-400">matheshm2909@gmail.com</p>
                            </div>
                        </div>

                        <div className="p-6 bg-[#1a1f26] rounded-xl border border-gray-800 flex items-center gap-4">
                            <Phone className="text-green-400" />
                            <div>
                                <h4 className="font-semibold">Phone</h4>
                                <p className="text-gray-400">+91 7305294524</p>
                            </div>
                        </div>

                        <div className="p-6 bg-[#1a1f26] rounded-xl border border-gray-800 flex items-center gap-4">
                            <MapPin className="text-purple-400" />
                            <div>
                                <h4 className="font-semibold">Address</h4>
                                <p className="text-gray-400">Madhurapuri, Theni - 625523</p>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-6">
                            <a href="https://github.com/Mathesh-299" target="_blank" rel="noreferrer">
                                <Github className="text-gray-400 hover:text-white" />
                            </a>
                            <a href="https://www.linkedin.com/in/matheshm29/" target="_blank" rel="noreferrer">
                                <Linkedin className="text-gray-400 hover:text-cyan-400" />
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}