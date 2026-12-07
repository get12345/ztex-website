import { Metadata } from "next";
import { ServiceFooterSections } from "@/components/service-footer-sections";

export const metadata: Metadata = {
  title: "撮影・映像制作（ブランド/商品/採用） | 株式会社SAND",
  description: "写真・動画など“素材”のクオリティを底上げし、ブランド・商品・採用すべてで「第一印象の信頼感」と「選ばれる理由」を伝え切れる状態をつくります。",
};

export default function VideoPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="section-inner py-16 md:py-20">
        <p className="section-eyebrow">SERVICE 03</p>

        <h1 className="mt-3 text-2xl font-semibold md:text-3xl lg:text-4xl">
          撮影・映像制作（ブランド/商品/採用）
        </h1>
        
        <div className="mt-12 space-y-12">
          {/* 成果 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">成果</h2>
            <p className="text-neutral-700 leading-relaxed">
              写真・動画など“素材”のクオリティを底上げし、ブランド・商品・採用すべてで「第一印象の信頼感」と「選ばれる理由」を伝え切れる状態をつくります。
            </p>
          </section>

          {/* 誰向け */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">こんな方へ</h2>
            <p className="text-neutral-700 leading-relaxed">
              会社・商品・人の魅力を、コーポレートサイト・ECサイト・採用ページ・SNSで一貫して伝わる写真・動画素材として整えたい企業。
            </p>
          </section>

          {/* 代表課題 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">代表課題</h2>
            <p className="text-neutral-700 leading-relaxed">
              スマホ写真や簡易動画が中心で、「なんとなく安っぽく見えてしまい、実力やサービス品質が伝わっていない」と感じている。
            </p>
          </section>

          {/* 提供内容 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">提供内容</h2>
            <ul className="space-y-4 text-neutral-700 leading-relaxed list-disc list-inside">
              <li>コーポレート／商品／採用向けの写真撮影・映像制作（ブランドムービー・サービス紹介動画・採用動画・インタビュー動画など）</li>
              <li>魅力を引き出す事前ヒアリングと企画提案（ストーリー設計・カット構成・ロケーション選定）</li>
              <li>Webサイト・EC・SNS・広告・採用媒体での二次利用を見据えたフォーマット設計（サイズ・比率・カットパターンの最適化）</li>
            </ul>
          </section>
        </div>

        {/* Common service footer elements (Works, Pricing, FAQ, Inquiry) */}
        <ServiceFooterSections serviceId="video" />
      </div>
    </div>
  );
}
