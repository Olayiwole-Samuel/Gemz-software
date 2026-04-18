export default function CTA() {
    return (
        <section className="py-28 bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-600 text-white relative overflow-hidden">
            {/* Subtle decorative glows */}
            <div className="absolute inset-0 bg-[radial-gradient(at_top_right,#ffffff10_0%,transparent_50%)]"></div>
            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

            <div className="max-w-4xl mx-auto px-6 md:px-10 text-center relative">
                {/* Main Headline */}
                <h2 className="text-5xl md:text-6xl font-semibold tracking-tighter leading-tight">
                    Let’s Build Something <span className="text-white">Scalable</span>
                </h2>

                {/* Subtext */}
                <p className="mt-6 text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                    Partner with us to create high-performance enterprise software
                    tailored to your business growth and long-term success.
                </p>

                {/* CTA Button */}
                <div className="mt-12">
                    <a
                        href="#contact-us"
                        className="group px-12 py-5 bg-white text-teal-700 font-semibold text-xl rounded-3xl shadow-2xl shadow-black/20 hover:scale-[1.04] active:scale-[0.97] transition-all duration-300 inline-flex items-center gap-4 mx-auto"
                    >
                        Get Free Consultation
                        <span className="text-2xl group-hover:translate-x-1 transition-transform">
              →
            </span>
                    </a>
                </div>

                {/* Trust line */}
                <p className="mt-10 text-sm text-white/70 tracking-wide">
                    No long sales calls • Fast onboarding • Results that matter
                </p>
            </div>
        </section>
    );
}