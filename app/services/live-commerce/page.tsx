import { Metadata } from "next";
import { ServiceFooterSections } from "@/components/service-footer-sections";

export const metadata: Metadata = {
  title: "ライブコマース支援（台本〜配信〜改善） | 株式会社SAND",
  description: "Instagramライブ・TikTokライブなどのライブコマースを、単発の“イベント配信”で終わらせず、LP・SNS・広告・CRMと連動させた「売上につながる仕組み」に変えます。",
};

export default function LiveCommercePage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="section-inner py-16 md:py-20">
        <p className="section-eyebrow">SERVICE 06</p>

        <h1 className="mt-3 text-2xl font-semibold md:text-3xl lg:text-4xl">
          ライブコマース支援（台本〜配信〜改善）
        </h1>
        
        <div className="mt-12 space-y-12">
          {/* 成果 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">成果</h2>
            <p className="text-neutral-700 leading-relaxed">
              Instagramライブ・TikTokライブなどのライブコマースを、単発の“イベント配信”で終わらせず、LP・SNS・広告・CRMと連動させた「売上につながる仕組み」に変えます。
            </p>
          </section>

          {/* こんな方へ */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">こんな方へ</h2>
            <p className="text-neutral-700 leading-relaxed">
              ライブコマースやライブ配信販売を始めたいものの、体制づくり・台本・進行・アーカイブ活用などのノウハウがなく、着手できていない企業。
            </p>
          </section>

          {/* 代表課題 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">代表課題</h2>
            <p className="text-neutral-700 leading-relaxed">
              配信しても視聴はされるが購買につながらない／「売れる型」がなく、毎回ゼロベースで準備に時間がかかる。
            </p>
          </section>

          {/* 提供内容 */}
          <section>
            <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-4 text-neutral-900">提供内容</h2>
            <ul className="space-y-4 text-neutral-700 leading-relaxed list-disc list-inside">
              <li>ライブコマース立ち上げ支援（体制設計／出演者・MCの役割整理／機材や配信環境のアドバイス）</li>
              <li>売上導線を意識した企画・台本・進行設計（商品紹介構成・オファー設計・コメント活用・クロージングの型づくり）</li>
              <li>配信後の振り返りと他施策への展開（アーカイブの切り抜き→SNS広告・LP・メルマガ・LINE配信への再利用設計）</li>
            </ul>
          </section>
        </div>

        {/* Common service footer elements (Works, Pricing, FAQ, Inquiry) */}
        <ServiceFooterSections serviceId="live-commerce" />
      </div>
    </div>
  );
}
