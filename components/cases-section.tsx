"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { cn } from "@/lib/utils";

import { casesData } from "@/lib/data";


export function CasesSection() {
  return (
    <section id="cases" className="border-b border-neutral-200 overflow-hidden bg-neutral-50">
      <div className="py-10 md:py-14">
        <div className="section-inner mb-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="section-eyebrow">CASES</p>
              <h2 className="section-title">SAND の導入イメージ</h2>
            </div>
            <p className="section-description max-w-md">
              個人情報や守秘義務の関係で、ここではイメージベースで紹介しています。
              実際のお打ち合わせでは、業種・規模・既存ツールを踏まえて、
              具体的なフロー図や概算コストまで一緒に整理します。
            </p>
          </div>
        </div>

        {/* Cases Container */}
        <div
          className={cn(
            "w-full",
            // Mobile: Manual Scroll
            "overflow-x-auto snap-x snap-mandatory scrollbar-hide",
            // Desktop: Infinite Scroll Mask
            "md:overflow-hidden md:[mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]"
          )}
        >
          <div
            className={cn(
              "flex gap-6 py-4",
              // Mobile: Padding & Width
              "w-max px-4",
              // Desktop: Animation
              "md:w-max md:px-0 md:animate-infinite-scroll hover:[animation-play-state:paused]"
            )}
          >
            {/* Original Items */}
            {casesData.map((item, idx) => (
              <Card
                key={item.title + idx}
                className="flex w-[85vw] md:w-[450px] flex-col shrink-0 overflow-hidden border-neutral-200 bg-white text-neutral-900 shadow-sm snap-center"
              >
                <div className="relative h-40 w-full bg-neutral-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover opacity-90 transition-opacity hover:opacity-100"
                  />
                  <div className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm px-3 py-1 rounded text-[10px] text-neutral-900 font-medium border border-neutral-200">
                    {item.label}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-base md:text-lg leading-snug text-neutral-900">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 space-y-3">
                    <div className="bg-red-50 p-3 rounded border border-red-100">
                      <p className="text-[10px] text-red-600 font-bold mb-1">■ 課題</p>
                      <p className="text-xs text-neutral-700 leading-relaxed">{item.issue}</p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded border border-blue-100">
                      <p className="text-[10px] text-blue-600 font-bold mb-1">■ 施策</p>
                      <p className="text-xs text-neutral-700 leading-relaxed">{item.measure}</p>
                    </div>
                    <div className="bg-emerald-50 p-3 rounded border border-emerald-100">
                      <p className="text-[10px] text-emerald-600 font-bold mb-1">■ 効果</p>
                      <p className="text-xs text-neutral-700 leading-relaxed">{item.effect}</p>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}

            {/* Duplicates for Infinite Scroll (Desktop Only) */}
            {casesData.map((item, idx) => (
              <Card
                key={item.title + "-dup-" + idx}
                className="hidden md:flex w-[450px] flex-col shrink-0 overflow-hidden border-neutral-200 bg-white text-neutral-900 shadow-sm"
              >
                <div className="relative h-40 w-full bg-neutral-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover opacity-90 transition-opacity hover:opacity-100"
                  />
                  <div className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm px-3 py-1 rounded text-[10px] text-neutral-900 font-medium border border-neutral-200">
                    {item.label}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-base md:text-lg leading-snug text-neutral-900">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 space-y-3">
                    <div className="bg-red-50 p-3 rounded border border-red-100">
                      <p className="text-[10px] text-red-600 font-bold mb-1">■ 課題</p>
                      <p className="text-xs text-neutral-700 leading-relaxed">{item.issue}</p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded border border-blue-100">
                      <p className="text-[10px] text-blue-600 font-bold mb-1">■ 施策</p>
                      <p className="text-xs text-neutral-700 leading-relaxed">{item.measure}</p>
                    </div>
                    <div className="bg-emerald-50 p-3 rounded border border-emerald-100">
                      <p className="text-[10px] text-emerald-600 font-bold mb-1">■ 効果</p>
                      <p className="text-xs text-neutral-700 leading-relaxed">{item.effect}</p>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
