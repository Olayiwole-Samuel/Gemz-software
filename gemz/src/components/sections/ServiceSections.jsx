import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Code, Zap, Shield, Layers } from "lucide-react";

const services = [
    {
        title: "Custom Development",
        description:
            "We build tailored systems that match your workflow, eliminate inefficiencies, and automate repetitive tasks so your business can scale smoothly without limitations.",
        image:
            "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1000&q=80",
    },
    {
        title: "Performance Optimization",
        description:
            "We improve speed, responsiveness, and system efficiency to deliver a seamless experience that keeps users engaged and increases conversions.",
        image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    },
    {
        title: "Security & Compliance",
        description:
            "We secure your platform, protect sensitive data, and ensure compliance so your users stay safe and your business avoids costly risks.",
        image:
            "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80",
    },
    {
        title: "Full Stack Solutions",
        description:
            "We deliver fully integrated frontend and backend systems built for scalability, reliability, and long-term growth without technical headaches.",
        image:
            "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1000&q=80",
    },
];

const icons = [Code, Zap, Shield, Layers];

export default function ServicesSection() {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <section className="relative py-20 px-4 sm:px-6 lg:px-12 overflow-hidden" id="service">

            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-green-100" />

            {/* Glow blobs */}
            <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-green-400 opacity-20 blur-3xl rounded-full" />
            <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-green-500 opacity-20 blur-3xl rounded-full" />

            <div className="relative max-w-7xl mx-auto">

                {/* HEADER */}
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-6">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        OUR EXPERTISE
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                        Our Solutions Are Built To{" "}
                        <span className="text-green-600">Scale</span>
                    </h2>

                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        We build smart, scalable software solutions engineered to solve real business problems with AI-powered, cloud-native technology. Our intelligent platforms eliminate inefficiencies, automate complex workflows, deliver real-time insights, and adapt effortlessly as your business grows.
                    </p>
                </div>

                {/* CARDS - 1 STRAIGHT LINE */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">

                    {services.map((service, index) => (
                        <TiltCard
                            key={index}
                            service={service}
                            Icon={icons[index]}
                            isActive={activeIndex === index}
                            setActive={() => setActiveIndex(index)}
                            unsetActive={() => setActiveIndex(null)}
                        />
                    ))}

                </div>
            </div>
        </section>
    );
}

/* =========================
   🎯 TILT CARD
========================= */

function TiltCard({ service, Icon, isActive, setActive, unsetActive }) {
    const cardRef = useRef(null);
    const glowRef = useRef(null);

    const handleMouseMove = (e) => {
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        cardRef.current.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;

        glowRef.current.style.background = `radial-gradient(
            circle at ${x}px ${y}px,
            rgba(34,197,94,0.35),
            transparent 70%
        )`;
    };

    const resetTilt = () => {
        cardRef.current.style.transform = `rotateX(0) rotateY(0) scale(1)`;
    };

    return (
        <div
            className="perspective relative"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
                resetTilt();
                unsetActive();
            }}
            onMouseEnter={setActive}
        >
            {/* OUTER GLOW */}
            <div
                className={`absolute -inset-1 rounded-2xl blur-xl transition duration-500
                ${isActive ? "opacity-100" : "opacity-0"}`}
                style={{
                    background:
                        "linear-gradient(135deg, #22c55e, #4ade80, #16a34a)",
                }}
            />

            <motion.div
                ref={cardRef}
                className="relative h-[460px] rounded-2xl overflow-hidden bg-white transition-all duration-300"
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Mouse glow */}
                <div
                    ref={glowRef}
                    className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition"
                />

                {/* Image */}
                <img
                    src={service.image}
                    alt={service.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-500
                    ${isActive ? "opacity-0 scale-110" : "opacity-100"}`}
                />

                {/* Overlay */}
                <div
                    className={`absolute inset-0 bg-black/40 transition-all duration-500
                    ${isActive ? "opacity-0" : "opacity-100"}`}
                />

                {/* Content */}
                <div className="relative z-10 p-7 flex flex-col justify-end h-full">

                    {/* Icon */}
                    <div className={`${isActive ? "opacity-100 mb-3" : "opacity-0"}`}>
                        <Icon className="w-9 h-9 text-green-600" />
                    </div>

                    {/* Title */}
                    <h3
                        className={`text-xl lg:text-2xl font-semibold transition
                        ${isActive ? "text-black mb-2" : "text-white"}`}
                    >
                        {service.title}
                    </h3>

                    {/* Description (NO SCROLL NOW) */}
                    <p
                        className={`text-sm lg:text-base text-gray-700 leading-relaxed transition-all duration-300
                        ${isActive ? "opacity-100 mt-1" : "opacity-0 h-0"}`}
                    >
                        {service.description}
                    </p>
                </div>
            </motion.div>
        </div>
    );
}