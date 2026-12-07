"use client";

import React, { useState } from "react";

interface GlowingCardProps {
  href: string;
  title: string;
  subtitle: string;
  description: string;
}

export function GlowingCard({ href, title, subtitle, description }: GlowingCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsFocused(true)}
      onMouseLeave={() => setIsFocused(false)}
      className="relative block w-full overflow-hidden rounded-xl p-[1px] bg-neutral-200 transition-all duration-300 hover:scale-[1.01] shadow-sm hover:shadow-md"
    >
      {/* Glowing background border */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 rounded-xl"
        style={{
          opacity: isFocused ? 1 : 0,
          background: `radial-gradient(250px circle at ${coords.x}px ${coords.y}px, #d97706, transparent 80%)`,
        }}
      />
      
      {/* Inner Content Card */}
      <div className="relative rounded-[11px] bg-neutral-950 p-6 md:p-8 text-neutral-100 flex flex-col justify-between h-full">
        <div>
          <span className="text-xs uppercase tracking-wider text-amber-500 font-bold">
            {subtitle}
          </span>
          <h3 className="text-xl font-bold mt-2 text-white">
            {title}
          </h3>
          <p className="mt-4 text-sm text-neutral-400 leading-relaxed">
            {description}
          </p>
        </div>
        
        <div className="mt-8 flex items-center gap-2 text-xs font-bold text-amber-500 hover:text-amber-400">
          <span>YouTubeでチャンネルを見る</span>
          <span>→</span>
        </div>
      </div>
    </a>
  );
}
