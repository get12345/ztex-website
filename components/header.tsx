// components/header.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const serviceLinks = [
  {
    href: "/services/automation",
    label: "AI業務改善",
  },
  {
    href: "/services/web",
    label: "Web制作",
  },
  {
    href: "/services/video",
    label: "撮影・映像制作",
  },
  {
    href: "/services/youtube",
    label: "YouTube運用",
  },
  {
    href: "/services/ai-video",
    label: "AI映像",
  },
  {
    href: "/services/live-commerce",
    label: "ライブコマース支援",
  },
];

const navItems = [
  { href: "/news", label: "NEWS" },
  { href: "/company", label: "COMPANY" },
  { href: "/recruit", label: "RECRUIT" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6">
        {/* 左：ロゴ */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-[0.2em] text-neutral-900">
            SAND Inc.
          </span>
        </Link>

        {/* 右側 */}
        <div className="flex items-center gap-4 md:gap-6">
          {/* ▼ デスクトップナビ */}
          <nav className="hidden items-center gap-5 text-[13px] text-neutral-600 md:flex">
            {/* TOP Link */}
            <Link
              href="/"
              className="hover:text-neutral-900 transition-colors"
            >
              TOP
            </Link>

            {/* ▼ サービス ドロップダウン */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[13px] text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                SERVICES
                <span className="text-xs text-neutral-400">▾</span>
              </button>

              <div
                className={`
        absolute right-0 top-full z-50 pt-2
        transition-all duration-150
        ${isServicesOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"}
      `}
              >
                <div className="w-56 rounded-xl border border-neutral-200 bg-white shadow-lg">
                  <div className="flex flex-col py-2">
                    {serviceLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="px-4 py-2.5 text-sm text-neutral-700 hover:bg-neutral-100"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* その他メニュー */}
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-neutral-900 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* デスクトップ CTA */}
          <Button
            asChild
            className="hidden h-9 rounded-full bg-black px-5 text-[12px] text-white hover:bg-neutral-800 md:inline-flex"
          >
            <Link href="/contact">CONTACT</Link>
          </Button>

          {/* ▼ モバイル：ハンバーガー */}
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 md:hidden"
            onClick={() => setOpen((v) => { if (v) setMobileServicesOpen(false); return !v; })}
            aria-label="メニューを開く"
          >
            <span className="flex flex-col items-center justify-center gap-[3px]">
              <span className="block h-[1.5px] w-4 rounded-full bg-neutral-900" />
              <span className="block h-[1.5px] w-4 rounded-full bg-neutral-900" />
              <span className="block h-[1.5px] w-4 rounded-full bg-neutral-900" />
            </span>
          </button>
        </div>
      </div>

      {/* ▼ モバイル用ドロワーメニュー */}
      {open && (
        <div className="border-t border-neutral-200 bg-white md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-3 text-sm text-neutral-700">
            {/* TOP */}
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="py-1.5 font-medium text-neutral-900"
            >
              TOP
            </Link>

            {/* Services Toggle */}
            <button
              type="button"
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className="flex w-full items-center justify-between py-1.5 text-left font-medium text-neutral-900"
            >
              <span>SERVICES</span>
              <span className={`text-[10px] text-neutral-400 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>
            {mobileServicesOpen && (
              <div className="pl-4 flex flex-col gap-1 border-l border-neutral-200 ml-1 mt-1 transition-all duration-200">
                {serviceLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setOpen(false);
                      setMobileServicesOpen(false);
                    }}
                    className="py-1.5 text-neutral-600 hover:text-neutral-900"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}

            {/* その他ナビ */}
            <div className="mt-3 flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-1.5"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* モバイル用 CTA */}
            <Button
              asChild
              className="mt-3 rounded-full bg-black text-xs text-white hover:bg-neutral-800"
            >
              <Link href="/contact" onClick={() => setOpen(false)}>
                CONTACT
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
