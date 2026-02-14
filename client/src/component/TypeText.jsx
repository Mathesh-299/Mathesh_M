import { useEffect, useState } from "react";

export default function TypingText() {
    const roles = [
        "Mathesh M",
        "Software Developer",
        "Full-Stack Developer",
        "ReactJS Developer"
    ];

    const [text, setText] = useState("");
    const [roleIndex, setRoleIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        const speed = isDeleting ? 50 : 100;

        const timer = setTimeout(() => {
            if (isDeleting) {
                setText(currentRole.substring(0, text.length - 1));
            } else {
                setText(currentRole.substring(0, text.length + 1));
            }

            if (!isDeleting && text === currentRole) {
                setTimeout(() => setIsDeleting(true), 1000);
            }

            if (isDeleting && text === "") {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % roles.length);
            }
        }, speed);

        return () => clearTimeout(timer);
    }, [text, isDeleting, roleIndex, roles]);

    return (
        <div className="inline-block bg-green-500/20 text-white/90 text-xl font-bold px-5 py-3 rounded-lg min-w-70">
            I’m {text}
            <span className="animate-pulse">|</span>
        </div>

    );
}
