"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type FAQItem = {
  question: string;
  answer: string;
};

export const DEFAULT_FAQS: FAQItem[] = [
  {
    question: "Q1. まだ課題が整理できていませんが、相談しても大丈夫ですか？",
    answer:
      "はい、問題ありません。\n無料相談では、現状のヒアリングから課題の整理、優先順位づけまで行います。\n「何から始めるべきかわからない」状態でも安心してご相談ください。",
  },
  {
    question: "Q2. AI導入に不安があります。現場で本当に使えますか？",
    answer:
      "定着しないAI導入は意味がありません。\n業務フローへの落とし込みや、実際に使うことを前提としたレクチャーまで含めて支援します。",
  },
  {
    question: "Q3. まずは一部のサービスだけ依頼できますか？",
    answer:
      "可能です。\n必要な部分から始め、成果や状況に応じて後から支援範囲を広げる形も歓迎しています。",
  },
  {
    question: "Q4. 社内に担当者がいなくても進められますか？",
    answer:
      "はい、問題ありません。\n体制づくりや役割整理からサポートし、無理のない進め方をご提案します。",
  },
  {
    question: "Q5. 無料相談では何をしますか？",
    answer:
      "現状のヒアリング、課題整理、方向性のご提案まで行います。\n無理な営業は行いませんので、ご安心ください。",
  },
];

type FAQSectionProps = {
  items?: FAQItem[];
};

export function FAQSection({ items = DEFAULT_FAQS }: FAQSectionProps) {
  return (
    <section id="faq" className="border-b border-neutral-200 bg-neutral-50">
      <div className="section-inner py-20 md:py-28">
        <div className="mb-12 md:mb-16">
          <p className="section-eyebrow">FAQ</p>
          <h2 className="section-title">よくあるご質問</h2>
          <p className="section-description">
            AI導入から「経営と現場の課題解決」まで。
            <br />
            経営者様・プロジェクト責任者様から寄せられる主な疑問にお答えします。
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {items.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="border border-neutral-200 bg-white px-6 rounded-lg data-[state=open]:bg-neutral-50 transition-colors shadow-sm"
              >
                <AccordionTrigger className="text-left text-sm md:text-base font-medium text-neutral-900 hover:text-neutral-700 py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-[15px] text-neutral-600 leading-relaxed pb-6 whitespace-pre-line">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
