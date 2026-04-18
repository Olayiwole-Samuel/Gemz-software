import { useEffect, useState } from "react";

const services = [
    {
        title: "Custom Development",
        image: "src/assets/Cutom.jpg",
        description:
            "Most businesses struggle with rigid, off-the-shelf software that limits growth and innovation. We solve this by engineering fully customized digital solutions tailored to your exact workflows, goals, and scale requirements.",
    },
    {
        title: "Performance Optimization",
        image: "src/assets/performance.png",
        description:
            "Slow applications cost you users, revenue, and trust. We identify bottlenecks and optimize them for lightning-fast performance.",
    },
    {
        title: "Security & Compliance",
        image: "src/assets/security.png",
        description:
            "Security is foundational. We protect sensitive data and ensure compliance across every layer of your system.",
    },
    {
        title: "Full-Stack Solutions",
        image: "src/assets/fullstack.png",
        description:
            "We deliver fully integrated full-stack solutions — from intuitive frontend to robust backend and cloud infrastructure.",
    },
];

const DURATION = 8000;

export default function HeroSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [startTime, setStartTime] = useState(Date.now());
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let frame;

        const animate = () => {
            const now = Date.now();
            const elapsed = now - startTime;

            if (elapsed >= DURATION) {
                setActiveIndex((prev) => (prev + 1) % services.length);
                setStartTime(now);
                setProgress(0);
            } else {
                setProgress((elapsed / DURATION) * 100);
            }

            frame = requestAnimationFrame(animate);
        };

        frame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frame);
    }, [startTime]);

    return (
        <section className="relative min-h-screen w-full overflow-hidden flex flex-col">
            {/* Background Images */}
            {services.map((service, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                        index === activeIndex
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-105"
                    }`}
                    style={{
                        backgroundImage: `url(${service.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
            ))}

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black/95 z-10" />

            {/* Main Content */}
            <div className="relative z-20 flex flex-col justify-center min-h-screen px-5 md:px-10 lg:px-16 py-20">
                <div className="max-w-3xl mx-auto lg:mx-0">
                    {/* Headline */}
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                        Building Scalable Digital Systems That{" "}
                        <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                            Solve Real Problems
                        </span>
                    </h1>

                    {/* Subtext */}
                    <p className="mt-6 text-base sm:text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl">
                        Most products fail due to poor performance, weak architecture, or lack of scalability.
                        We engineer high-performance, secure, and scalable solutions that help your business grow without technical limitations.
                    </p>

                    {/* Supporting Points */}
                    <div className="mt-8 space-y-3 text-zinc-400">
                        <div className="flex items-start gap-3">
                            <span className="text-green-400 mt-1.5">→</span>
                            <p className="text-base md:text-lg">
                                Built with modern frameworks and scalable architecture
                            </p>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-green-400 mt-1.5">→</span>
                            <p className="text-base md:text-lg">
                                Optimized for performance, security, and real-world usage
                            </p>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-green-400 mt-1.5">→</span>
                            <p className="text-base md:text-lg">
                                Designed to handle growth without breaking
                            </p>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className="mt-10">
                        <a
                            href="#contact-us"
                            className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 text-black font-semibold text-lg hover:scale-105 active:scale-95 transition-all duration-200"
                        >
                            Get Started
                        </a>
                    </div>

                    {/* Active Service Indicator */}
                    <div className="mt-12 md:mt-16">
                        <p className="text-green-400 text-sm md:text-base tracking-[2px] uppercase font-medium">
                            {services[activeIndex].title}
                        </p>

                        {/* Progress Bar */}
                        <div className="mt-3 w-full max-w-xs h-0.5 bg-white/20 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-100 ease-linear"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Service Navigation Dots (visible on mobile) */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3 md:hidden">
                {services.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => {
                            setActiveIndex(index);
                            setStartTime(Date.now());
                            setProgress(0);
                        }}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                            index === activeIndex
                                ? "bg-green-400 scale-125"
                                : "bg-white/40"
                        }`}
                    />
                ))}
            </div>
        </section>
    );
}