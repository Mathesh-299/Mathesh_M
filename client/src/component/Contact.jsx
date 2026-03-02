import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import API from "../services/Api";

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
        try {
            const response = await API.post("/contact", formData);
            if (response.status === 200) {
                setSuccess(true);
                setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    phone: "",
                    message: ""
                });
            }
            setTimeout(() => setSuccess(false), 3000);
        } catch (error) {
            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert("Server not responding");
            }
        }
        setIsSubmitting(false);
    };

    const fadeUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="contact" className="min-h-screen bg-[#0f1216] text-white pt-20 pb-20 px-4 overflow-hidden">
            <div className="max-w-6xl mx-auto">

                {/* Animated Heading */}
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-green-400 to-cyan-400">
                        Let's Start a Conversation
                    </h2>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">

                    {/* Animated Form */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="bg-[#1a1f26] p-8 rounded-2xl border border-gray-800 shadow-lg"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">

                            {["firstName", "lastName", "email", "phone"].map((field, i) => (
                                <motion.div
                                    key={field}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <input
                                        type={field === "email" ? "email" : "text"}
                                        name={field}
                                        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                                        value={formData[field]}
                                        onChange={handleChange}
                                        className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-cyan-400 focus:scale-105 transition-all duration-300 outline-none"
                                    />
                                    {errors[field] && (
                                        <p className="text-red-400 text-sm mt-1">{errors[field]}</p>
                                    )}
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <textarea
                                    name="message"
                                    rows="4"
                                    placeholder="Your Message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-cyan-400 focus:scale-105 transition-all duration-300 outline-none resize-none"
                                />
                                {errors.message && (
                                    <p className="text-red-400 text-sm mt-1">{errors.message}</p>
                                )}
                            </motion.div>

                            <AnimatePresence>
                                {success && (
                                    <motion.p
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="text-green-400 text-sm text-center"
                                    >
                                        ✅ Message sent successfully!
                                    </motion.p>
                                )}
                            </AnimatePresence>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3 bg-linear-to-r from-cyan-500 to-green-500 text-black font-semibold rounded-lg transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? (
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ repeat: Infinity, duration: 1 }}
                                        className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                                    />
                                ) : (
                                    <>
                                        Send Message <Send size={18} />
                                    </>
                                )}
                            </motion.button>

                        </form>
                    </motion.div>

                    {/* Animated Contact Info */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {[Mail, Phone, MapPin].map((Icon, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05 }}
                                className="p-6 bg-[#1a1f26] rounded-xl border border-gray-800 flex items-center gap-4 transition-all"
                            >
                                <Icon className="text-cyan-400" />
                                <div>
                                    <h4 className="font-semibold">
                                        {i === 0 ? "Email" : i === 1 ? "Phone" : "Address"}
                                    </h4>
                                    <p className="text-gray-400">
                                        {i === 0
                                            ? "matheshm2909@gmail.com"
                                            : i === 1
                                                ? "+91 7305294524"
                                                : "Madhurapuri, Theni - 625523"}
                                    </p>
                                </div>
                            </motion.div>
                        ))}

                        <div className="flex gap-4 pt-6">
                            <a href="https://github.com/Mathesh-299" target="_blank" rel="noreferrer">
                                <Github className="text-gray-400 hover:text-white transition-all hover:scale-125" />
                            </a>
                            <a href="https://www.linkedin.com/in/matheshm29/" target="_blank" rel="noreferrer">
                                <Linkedin className="text-gray-400 hover:text-cyan-400 transition-all hover:scale-125" />
                            </a>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}