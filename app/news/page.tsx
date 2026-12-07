import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { newsItems } from "@/lib/data";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
    title: "お知らせ | 株式会社SAND",
    description: "株式会社SANDの最新ニュース、プレスリリース、休業案内などのお知らせ一覧です。",
};

export default function NewsPage() {
    return (
        <div className="min-h-screen bg-white text-neutral-900">
            <div className="mx-auto max-w-4xl px-4 py-20 md:px-6 lg:py-28">
                <div className="mb-12">
                    <Button
                        asChild
                        variant="link"
                        className="px-0 text-neutral-600 hover:text-neutral-900"
                    >
                        <Link href="/" className="flex items-center gap-2">
                            <ArrowLeft className="h-4 w-4" />
                            Back to Top
                        </Link>
                    </Button>
                    <h1 className="mt-6 text-3xl font-bold tracking-tight md:text-4xl text-neutral-900">NEWS</h1>
                    <p className="mt-4 text-neutral-600">最新のお知らせ</p>
                </div>

                <div className="space-y-12">
                    {newsItems.map((item, i) => (
                        <article key={i} className="border-b border-neutral-200 pb-10 last:border-b-0">
                            <div className="flex flex-wrap items-center gap-3 mb-3">
                                <time className="text-sm tabular-nums text-neutral-500">{item.date}</time>
                                <span className="inline-block rounded bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-600 border border-neutral-200">
                                    {item.category}
                                </span>
                            </div>
                            <h2 className="text-xl font-semibold text-neutral-900 mb-4">
                                {item.title}
                            </h2>
                            {item.content && (
                                <div className="text-neutral-700 text-sm md:text-[15px] leading-relaxed whitespace-pre-line bg-neutral-50/80 p-6 rounded-2xl border border-neutral-100">
                                    {item.content}
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
