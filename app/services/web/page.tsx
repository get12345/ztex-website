import { Metadata } from "next";
import { ServiceFooterSections } from "@/components/service-footer-sections";

export const metadata: Metadata = {
  title: "Web制作（採用/集客）＋導線設計 | 株式会社SAND",
  description: "採用サイト・採用LPを中心に、御社の強みと魅力が一目で伝わる構成と導線設計で、「応募数」と「応募の質」を同時に高めます。",
};

export default function WebPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="section-inner py-16 md:py-20">
        <p className="section-eyebrow">SERVICE 02</p>

        <h1 className="mt-3 text-2xl font-semibold md:text-3xl lg:text-4xl">
          Web制作（採用/集客）＋導線設計
        </h1>
        
        <div className="mt-12 space-y-12">
          {/* 成果 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">成果</h2>
            <p className="text-neutral-700 leading-relaxed">
              採用サイト・採用LPを中心に、御社の強みと魅力が一目で伝わる構成と導線設計で、「応募数」と「応募の質」を同時に高めます。
            </p>
          </section>

          {/* 誰向け */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">こんな方へ</h2>
            <p className="text-neutral-700 leading-relaxed">
              採用特化のHP／LP（採用サイト・求人ページ）を整え、母集団形成とミスマッチ防止を両立させたい企業の経営者・人事担当者様。
            </p>
          </section>

          {/* 代表課題 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">代表課題</h2>
            <p className="text-neutral-700 leading-relaxed">
              自社の強み・カルチャーが言語化されておらず、採用サイトを見られても「応募」や「問い合わせ」にまでつながらない。
            </p>
          </section>

          {/* 提供内容 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">提供内容</h2>
            <ul className="space-y-4 text-neutral-700 leading-relaxed list-disc list-inside">
              <li>採用特化型Web制作（採用サイト・採用LP・求人ページ）の企画設計（ペルソナ設計／訴求軸／ストーリー構成）</li>
              <li>質の高い写真・動画を活用したビジュアル設計（トップビジュアル・社員紹介・ストーリームービーで“働くイメージ”を可視化）</li>
              <li>CVR向上を見据えた導線設計（CTA配置／エントリーフォーム改善／閲覧〜応募までの動線設計と改善提案）</li>
            </ul>
          </section>
        </div>

        {/* Common service footer elements (Works, Pricing, FAQ, Inquiry) */}
        <ServiceFooterSections serviceId="web" />
      </div>
    </div>
  );
}
