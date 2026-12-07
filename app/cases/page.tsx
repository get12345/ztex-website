import { Metadata } from "next";
import Image from "next/image";
import { casesData } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
    title: "導入事例 | 株式会社SAND",
    description: "SANDによるAI導入、業務自動化、生成AI活用の実績をご紹介します。",
};

export default function CasesPage() {
    return (
        <div className="min-h-screen bg-black pt-24 pb-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-16 text-center">
                    <h1 className="mb-4 text-3xl font-bold text-white md:text-4xl">
                        CASES
                    </h1>
                    <p className="text-neutral-400">
                        SANDの導入事例をご紹介します。
                    </p>
                </div>

                <div className="mx-auto max-w-5xl space-y-20">
                    {casesData.map((item, idx) => (
                        <div
                            key={idx}
                            className="group relative flex flex-col gap-8 overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900/30 p-6 md:flex-row md:items-center md:p-8"
                        >
                            {/* Image */}
                            <div className="relative aspect-video w-full overflow-hidden rounded-xl md:w-1/2">
                                <div className="absolute inset-0 bg-neutral-800 animate-pulse" />
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Content */}
                            <div className="flex flex-col justify-center space-y-4 md:w-1/2">
                                <div>
                                    <Badge variant="outline" className="mb-3 border-neutral-700 text-neutral-400">
                                        {item.label}
                                    </Badge>
                                    <h2 className="text-2xl font-bold text-white md:text-3xl">
                                        {item.title}
                                    </h2>
                                </div>

                                <div className="space-y-3 pt-2 text-sm">
                                    <div className="bg-red-950/20 p-3 rounded border border-red-900/30">
                                        <p className="text-[10px] text-red-400 font-bold mb-1">■ 課題</p>
                                        <p className="text-xs text-neutral-300 leading-relaxed">{item.issue}</p>
                                    </div>
                                    <div className="bg-blue-950/20 p-3 rounded border border-blue-900/30">
                                        <p className="text-[10px] text-blue-400 font-bold mb-1">■ 施策</p>
                                        <p className="text-xs text-neutral-300 leading-relaxed">{item.measure}</p>
                                    </div>
                                    <div className="bg-emerald-950/20 p-3 rounded border border-emerald-900/30">
                                        <p className="text-[10px] text-emerald-400 font-bold mb-1">■ 効果</p>
                                        <p className="text-xs text-neutral-300 leading-relaxed">{item.effect}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
