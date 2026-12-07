

const technologies = [
    { name: "ChatGPT", type: "AI Model" },
    { name: "Gemini", type: "AI Model" },
    { name: "Claude", type: "AI Model" },
    { name: "Zapier", type: "Automation" },
    { name: "Make", type: "Automation" },
    { name: "GAS", type: "Automation" },
    { name: "After Effects", type: "Creative" },
    { name: "Premiere Pro", type: "Creative" },
    { name: "Figma", type: "Design" },
    { name: "GA4", type: "Analytics" },
    { name: "Search Console", type: "Analytics" },
    { name: "YouTube Analytics", type: "Analytics" },
];

export function TechStack() {
    return (
        <section className="border-b border-neutral-200 bg-white py-10 overflow-hidden">
            <div className="mb-8 text-center space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">
                    TECHNOLOGY & TRUST
                </p>
                <h3 className="text-lg md:text-xl font-bold text-neutral-900">
                    AI活用 × クリエイティブ × マーケ支援を一気通貫で。
                </h3>

                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 px-4 max-w-4xl mx-auto">
                    {[
                        "AI業務改善", "Web制作（採用・集客）", "撮影・映像制作",
                        "YouTube運用", "AI映像", "ライブコマース支援"
                    ].map(area => (
                        <span key={area} className="text-xs md:text-sm text-neutral-600 border border-neutral-200 rounded-full px-3 py-1 bg-neutral-50">
                            {area}
                        </span>
                    ))}
                </div>
            </div>

            <div className="relative flex w-full overflow-hidden py-4">
                {/* Gradients for fade effect */}
                <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-white to-transparent" />
                <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-white to-transparent" />

                {/* Marquee Container */}
                <div className="flex w-max animate-infinite-scroll gap-12 px-12 hover:[animation-play-state:paused]">
                    {/* Original Set */}
                    {technologies.map((tech, idx) => (
                        <div
                            key={tech.name + idx}
                            className="flex items-center gap-3 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                        >
                            <span className="text-xl font-bold text-neutral-700">{tech.name}</span>
                        </div>
                    ))}

                    {/* Duplicate Set for seamless loop */}
                    {technologies.map((tech, idx) => (
                        <div
                            key={tech.name + "-dup-" + idx}
                            className="flex items-center gap-3 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                        >
                            <span className="text-xl font-bold text-neutral-700">{tech.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
