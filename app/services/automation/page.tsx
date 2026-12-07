import { Metadata } from "next";
import { ServiceFooterSections } from "@/components/service-footer-sections";

export const metadata: Metadata = {
  title: "AI業務改善 | 株式会社SAND",
  description: "生成AI・ChatGPTを業務フローに組み込み、繰り返し作業を自動化することで、残業やムダ時間を削減し「考える仕事」に集中できる体制をつくります。",
};

export default function AutomationPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="section-inner py-16 md:py-20">
        <p className="section-eyebrow">SERVICE 01</p>

        <h1 className="mt-3 text-2xl font-semibold md:text-3xl lg:text-4xl">
          AI業務改善
        </h1>
        
        <div className="mt-12 space-y-12">
          {/* 成果 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">成果</h2>
            <p className="text-neutral-700 leading-relaxed">
              生成AI・ChatGPTを業務フローに組み込み、繰り返し作業を自動化することで、残業やムダ時間を削減し「考える仕事」に集中できる体制をつくります。
            </p>
          </section>

          {/* こんな方へ */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">こんな方へ</h2>
            <p className="text-neutral-700 leading-relaxed">
              AI業務改善（生成AI／ChatGPT／RPA）を進めたいが、どの業務から着手すべきか・導入プロセスや優先順位が決め切れていない中小企業の経営者・現場責任者様。
            </p>
          </section>

          {/* 代表課題 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">代表課題</h2>
            <p className="text-neutral-700 leading-relaxed">
              ChatGPTなどを“試すだけ”で終わり、現場で使われず定着しない／効果測定ができず、AI投資の是非や ROI が判断できない。
            </p>
          </section>

          {/* 提供内容 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">提供内容</h2>
            <ul className="space-y-4 text-neutral-700 leading-relaxed list-disc list-inside">
              <li>現状ヒアリング＆業務棚卸しによる「AI向き業務」の可視化（優先度・工数削減インパクトの整理）</li>
              <li>生成AI／RPAを組み込んだ業務フロー設計（テンプレ化・運用ルール・マニュアル整備・社内研修）</li>
              <li>小さく始めるPoC設計〜実行サポート（KPI設計→検証→本格導入まで伴走）</li>
            </ul>
          </section>
        </div>

        {/* Common service footer elements (Works, Pricing, FAQ, Inquiry) */}
        <ServiceFooterSections serviceId="automation" />
      </div>
    </div>
  );
}
