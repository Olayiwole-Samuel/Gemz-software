import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
    {
        title: "Discovery",
        description:
            "We deeply understand your business goals, users, and technical requirements to define a clear path forward.",
    },
    {
        title: "Architecture",
        description:
            "We design scalable, high-performance system architecture with modern best practices.",
    },
    {
        title: "Development",
        description:
            "Clean, efficient, and maintainable code built using cutting-edge technologies.",
    },
    {
        title: "Deployment",
        description:
            "Seamless launch with performance optimization, monitoring, and long-term scalability.",
    },
];

export default function WorkflowSection() {
    const [index, setIndex] = useState(0);

    const goToPrev = () => {
        setIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
    };

    const goToNext = () => {
        setIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1));
    };

    const getCardPosition = (i) => {
        if (i === index) return "center";
        if (i === (index - 1 + steps.length) % steps.length) return "left";
        if (i === (index + 1) % steps.length) return "right";
        return "hidden";
    };

    return (
        <section className="relative py-24 bg-[#06110B] text-white overflow-hidden">
            {/* Background Moving Dots - unchanged */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(50)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-white rounded-full"
                        style={{
                            width: Math.random() * 2 + 1 + "px",
                            height: Math.random() * 2 + 1 + "px",
                            top: Math.random() * 100 + "%",
                            left: Math.random() * 100 + "%",
                        }}
                        animate={{
                            y: [0, -100],
                            opacity: [0, 0.7, 0],
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            ease: "linear",
                            delay: Math.random() * 10,
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 max-w-6xl mx-auto text-center mb-16">
                <h4 className="text-green-400 tracking-widest uppercase text-sm mb-4">
                    Proven Workflow
                </h4>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    Our Development Process
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    A structured, battle-tested workflow designed for scalability, clarity, and exceptional results.
                </p>
            </div>

            <div className="relative z-10 flex items-center justify-center">
                <div className="relative w-full max-w-5xl h-[420px] flex items-center justify-center">
                    {steps.map((step, i) => {
                        const position = getCardPosition(i);
                        if (position === "hidden") return null;

                        const isLeft = position === "left";
                        const isRight = position === "right";

                        return (
                            <motion.div
                                key={i}
                                initial={false}                    // Prevents initial flash
                                animate={{
                                    opacity: position === "center" ? 1 : 0.6,
                                    scale: position === "center" ? 1 : 0.88,
                                    x: isLeft ? -280 : isRight ? 280 : 0,
                                    zIndex: position === "center" ? 20 : 10,
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 280,      // Higher = snappier
                                    damping: 28,         // Controls bounce (lower = more overshoot)
                                    mass: 0.8,
                                }}
                                className={`absolute w-[280px] md:w-[320px] h-[380px] rounded-3xl 
                                    bg-gradient-to-br from-[#0A1F16] to-[#07140E] 
                                    border border-green-500/10 shadow-2xl p-8 backdrop-blur-xl 
                                    cursor-pointer select-none transition-colors
                                    ${position === "center" ? "cursor-default" : "hover:border-green-500/40"}`}
                                onClick={() => {
                                    if (isLeft) goToPrev();
                                    if (isRight) goToNext();
                                }}
                                style={{
                                    cursor: position === "center" ? "default" : "pointer",
                                }}
                            >
                                <h3 className="text-xl font-semibold mb-4 text-white">
                                    {step.title}
                                </h3>

                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {step.description}
                                </p>

                                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-30" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}