import { Metadata } from "next";
import { ServiceFooterSections } from "@/components/service-footer-sections";

export const metadata: Metadata = {
  title: "YouTube運用（企画・制作・改善） | 株式会社SAND",
  description: "YouTubeチャンネル運用を「なんとなく投稿」から卒業させ、企画・撮影・編集・分析まで一気通貫で支援し、“見られる”だけでなく“問い合わせ・応募につながるメディア”に育てます。",
};

export default function YouTubePage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="section-inner py-16 md:py-20">
        <p className="section-eyebrow">SERVICE 04</p>

        <h1 className="mt-3 text-2xl font-semibold md:text-3xl lg:text-4xl">
          YouTube運用（企画・制作・改善）
        </h1>
        
        <div className="mt-12 space-y-12">
          {/* 成果 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">成果</h2>
            <p className="text-neutral-700 leading-relaxed">
              YouTubeチャンネル運用を「なんとなく投稿」から卒業させ、企画・撮影・編集・分析まで一気通貫で支援し、“見られる”だけでなく“問い合わせ・応募につながるメディア”に育てます。
            </p>
          </section>

          {/* こんな方へ */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">こんな方へ</h2>
            <p className="text-neutral-700 leading-relaxed">
              採用・集客・ブランディング目的で、自社YouTubeチャンネル（採用YouTube・企業チャンネル）を立ち上げたい／伸ばしたい企業。
            </p>
          </section>

          {/* 代表課題 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">代表課題</h2>
            <p className="text-neutral-700 leading-relaxed">
              動画を作っても再生数が伸びない／継続して投稿できない／運用体制が整わず、YouTubeチャンネルが“放置状態”になっている。
            </p>
          </section>

          {/* 提供内容 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">提供内容</h2>
            <ul className="space-y-4 text-neutral-700 leading-relaxed list-disc list-inside">
              <li>単発動画〜シリーズ企画までの企画・構成（採用密着動画・代表インタビュー・サービス紹介・Q&A動画 など）</li>
              <li>YouTubeチャンネル運用代行（サムネ・タイトル設計／投稿スケジュール設計／アナリティクス分析による改善提案）</li>
              <li>「月◯本投稿できる体制づくり」を目指した運用設計（出演者の負担設計／社内運用フロー構築／継続しやすい撮影・編集の型づくり）</li>
            </ul>
          </section>
        </div>

        {/* Common service footer elements (Works, Pricing, FAQ, Inquiry) */}
        <ServiceFooterSections serviceId="youtube" />
      </div>
    </div>
  );
}
