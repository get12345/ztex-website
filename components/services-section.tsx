// components/services-section.tsx

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/lib/data";

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-neutral-200 bg-white">
      <div className="section-inner py-10 md:py-14">
        <p className="section-eyebrow">SERVICES</p>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="section-title">
            AI・CREATIVE・MARKETING
            <br />
            必要な機能を、必要なだけ。
          </h2>
          <p className="section-description max-w-md">
            AIによる業務改善から、Web・映像制作、運用支援まで。
            <br />
            企業の成長フェーズに合わせ、最適な手段を組み合わせて提供します。
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service) => (
            <Card
              key={service.title}
              className="flex flex-col overflow-hidden border-neutral-200 bg-white text-neutral-900 
                         shadow-sm hover:shadow-md
                         transition-all
                         hover:-translate-y-0.5 hover:border-neutral-300"
            >
              <div className="flex flex-1 flex-col p-6">
                <CardHeader className="p-0 mb-4">
                  <CardTitle className="text-lg md:text-xl text-neutral-900">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between gap-6 p-0">
                  <div className="space-y-4">
                    <p className="text-xs text-neutral-600 md:text-sm">
                      {service.body}
                    </p>
                    <ul className="space-y-1">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-[11px] text-neutral-500"
                        >
                          <span className="block h-1 w-1 rounded-full bg-neutral-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    asChild
                    variant="link"
                    className="h-auto w-fit p-0 text-xs text-neutral-600 hover:text-neutral-900 hover:no-underline group"
                  >
                    <Link href={service.href} className="flex items-center gap-1">
                      View Detail
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
