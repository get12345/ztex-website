"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { newsItems } from "@/lib/data";
import dynamic from "next/dynamic";

// Dynamically import the 3D Quantum Field background to avoid Next.js SSR hydration mismatches
const Dark3DQuantumField = dynamic(
  () =>
    import("./Dark3DQuantumField").then(
      (mod) => mod.Dark3DQuantumField
    ),
  { ssr: false }
);

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-neutral-200 bg-white"
    >
      {/* 3D Cybernetic Quantum Field Background (White BG, Dark Particles) */}
      <Dark3DQuantumField />

      {/* Ambient soft white overlay for readability on the left */}
      <div className="absolute inset-y-0 left-0 w-full max-w-2xl bg-gradient-to-r from-white/98 via-white/80 to-transparent pointer-events-none z-0" />

      {/* Grid structure overlay */}
      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-6xl flex-col items-start justify-center px-4 py-20 md:px-6 lg:py-28 pointer-events-none">
        <motion.div
          className="max-w-xl space-y-8 pointer-events-auto"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1
            className="text-2xl font-bold leading-tight text-neutral-900
             sm:text-3xl md:text-5xl md:leading-tight lg:text-6xl lg:leading-snug"
          >
            <span className="md:whitespace-nowrap">
              小さな信頼を積み、<br className="md:hidden" />
              大きな挑戦を共に
            </span>
          </h1>
          <p className="text-sm leading-relaxed text-neutral-600 md:text-lg md:leading-relaxed">
            大きな成果は、小さなことの積み重ねでしか生まれない。
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button
              asChild
              className="h-12 rounded-full bg-black px-8 text-sm font-medium text-white transition-all hover:bg-neutral-800 hover:scale-105 shadow-sm"
            >
              <a href="/contact">無料相談</a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-neutral-300 bg-white/50 backdrop-blur-sm px-8 text-sm font-medium text-neutral-900 transition-all hover:bg-white/90"
            >
              <a href="#services">サービスを見る</a>
            </Button>
          </div>

          <div id="news" className="mt-12 w-full max-w-md rounded-2xl border border-neutral-200 bg-white/60 p-5 backdrop-blur-md md:mt-16 shadow-sm">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <span className="text-[10px] font-medium tracking-widest text-neutral-500">NEWS</span>
              <a href="/news" className="text-[10px] text-neutral-500 hover:text-neutral-900 transition-colors">View All →</a>
            </div>
            <ul className="mt-4 space-y-3">
              {newsItems.slice(0, 3).map((item, i) => (
                <li key={i} className="group flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                  <span className="tabular-nums text-xs text-neutral-500 group-hover:text-neutral-900 transition-colors">{item.date}</span>
                  <a href="/news" className="text-xs text-neutral-700 group-hover:text-black transition-colors line-clamp-1">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
