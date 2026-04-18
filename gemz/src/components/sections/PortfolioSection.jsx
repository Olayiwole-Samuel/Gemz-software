import React from 'react';
import { motion } from 'framer-motion';

const projects = [
    {
        tag: "ENTERPRISE ARCHITECTURE",
        title: "Strategic Supply Chain Orchestration",
        desc: "Transformed fragmented procurement workflows into a unified, high-velocity ecosystem. This system eliminates manual bottlenecks and vendor friction by automating complex approvals.",
        impact: "Engineered to reduce operational overhead by 40%.",
        tech: ["Microservices", "ERP Integration", "Distributed DB"]
    },
    {

        tag: "MISSION CRITICAL",
        title: "Resilience & Disaster Recovery Engine",
        desc: "A fortress for data volatility. This solution provides automated, zero-latency backup protocols designed for environments where downtime is not an option.",
        impact: "Guarantees 99.999% data availability for enterprise assets.",
        tech: ["Hybrid Cloud", "AES-256", "Predictive Analytics"]
    },
    {

        tag: "CUSTOM WEB SOLUTIONS",
        title: "Maritime Operations Digital Hub",
        desc: "Bridging legacy maritime traditions and digital efficiency. We solved real-time vessel tracking challenges with a high-performance interface for low-bandwidth environments.",
        impact: "Cuts coordination errors by half across global fleets.",
        tech: ["React", "Data Streaming", "Offline-First"]
    },
    {

        tag: "PROPERTY TECHNOLOGY",
        title: "Ecosystem for Modern Real Estate",
        desc: "Solving the 'information silo' problem by integrating tenant relations, financial reporting, and maintenance into a single, intuitive dashboard.",
        impact: "Accelerated lease-to-signature cycles by 30%.",
        tech: ["Fullstack", "GIS Mapping", "Logic Engines"]
    }
];

const PortfolioSection = () => {
    return (
        <div className="min-h-screen bg-[#020b08] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#0a261a] via-[#020b08] to-[#010503] text-white py-20 px-6 font-sans">
            <div className="max-w-7xl mx-auto">

                {/* Header Section */}
                <div className="text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-emerald-500 font-bold tracking-[0.3em] text-xs uppercase"
                    >
                        Product Blueprints
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-semibold mt-4 mb-6 tracking-tight"
                    >
                        Engineered Solutions
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-emerald-100/60 max-w-2xl mx-auto text-lg leading-relaxed"
                    >
                        We don't just build software; we architect solutions to complex business friction.
                        Explore our high-performance blueprints.
                    </motion.p>
                </div>

                {/* Grid Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -8 }}
                            className="group relative p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.05] transition-all duration-500 overflow-hidden"
                        >
                            {/* Card Glow Effect */}
                            <div className="absolute -inset-px bg-gradient-to-br from-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-12">
                                    <span className="text-white/20 font-mono text-lg">{project.number}</span>
                                    <span className="text-[10px] font-bold tracking-widest text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full bg-emerald-500/5">
                    {project.tag}
                  </span>
                                </div>

                                <h3 className="text-2xl font-medium mb-4 group-hover:text-emerald-300 transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-white/50 leading-relaxed mb-6 italic">
                                    "{project.desc}"
                                </p>

                                <div className="mb-8">
                                    <p className="text-sm text-emerald-100/80 font-medium">
                                        <span className="text-emerald-500">Result:</span> {project.impact}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                                    {project.tech.map((t, i) => (
                                        <span key={i} className="text-[11px] text-white/40 uppercase tracking-tighter">
                      {t} {i !== project.tech.length - 1 && "•"}
                    </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PortfolioSection;