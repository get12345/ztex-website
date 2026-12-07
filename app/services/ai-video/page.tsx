import { Metadata } from "next";
import { ServiceFooterSections } from "@/components/service-footer-sections";

export const metadata: Metadata = {
  title: "AI映像（短納期・量産・検証） | 株式会社SAND",
  description: "AI動画制作を活用して広告クリエイティブを短期間で量産し、テスト速度を上げることで「勝ちクリエイティブ・勝ち訴求」をいち早く見つけ、機会損失を減らします。",
};

export default function AIVideoPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="section-inner py-16 md:py-20">
        <p className="section-eyebrow">SERVICE 05</p>

        <h1 className="mt-3 text-2xl font-semibold md:text-3xl lg:text-4xl">
          AI映像（短納期・量産・検証）
        </h1>
        
        <div className="mt-12 space-y-12">
          {/* 成果 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">成果</h2>
            <p className="text-neutral-700 leading-relaxed">
              AI動画制作を活用して広告クリエイティブを短期間で量産し、テスト速度を上げることで「勝ちクリエイティブ・勝ち訴求」をいち早く見つけ、機会損失を減らします。
            </p>
          </section>

          {/* こんな方へ */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">こんな方へ</h2>
            <p className="text-neutral-700 leading-relaxed">
              EC・D2C・アパレル・美容商材などで、運用型広告（Meta広告・TikTok広告等）の動画クリエイティブを短期間で大量にテストしたいマーケティング担当者様。
            </p>
          </section>

          {/* 代表課題 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">代表課題</h2>
            <p className="text-neutral-700 leading-relaxed">
              制作リソース不足で広告動画の本数が足りず、テスト回数を増やせない／訴求検証が追いつかず、機会損失が出ている。
            </p>
          </section>

          {/* 提供内容 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">提供内容</h2>
            <ul className="space-y-4 text-neutral-700 leading-relaxed list-disc list-inside">
              <li>AI動画制作による短納期納品（静止画→動画化・AIキャラクター・AIプロダクトモーションなどで制作不足を解消）</li>
              <li>UGC風・ハイクオリティ両軸に対応したAI広告動画クリエイティブ制作（フック・オファー・ベネフィットのパターン出し）</li>
              <li>媒体別・用途別の量産と最適化（尺／比率／フォーマットをMeta・TikTok・YouTubeショート向けに最適化し、テスト設計まで伴走）</li>
            </ul>
          </section>
        </div>

        {/* Common service footer elements (Works, Pricing, FAQ, Inquiry) */}
        <ServiceFooterSections serviceId="ai-video" />
      </div>
    </div>
  );
}
