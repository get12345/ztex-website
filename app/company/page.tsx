import { Metadata } from "next";

export const metadata: Metadata = {
  title: "会社概要 | 株式会社SAND",
  description: "株式会社SANDの会社概要。所在地、設立日、事業内容などについてご紹介します。",
};

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="section-inner py-16 md:py-20">
        <p className="section-eyebrow">COMPANY</p>

        <h1 className="mt-3 text-3xl font-semibold md:text-4xl">
          会社概要
        </h1>

        {/* ここに会社情報を並べていく */}
        <div className="mt-8">
          <dl className="divide-y divide-neutral-200 border-t border-neutral-200">
            <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <dt className="font-medium text-neutral-500">会社名</dt>
              <dd className="text-neutral-900 md:col-span-2">株式会社SAND</dd>
            </div>
            <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <dt className="font-medium text-neutral-500">代表取締役</dt>
              <dd className="text-neutral-900 md:col-span-2">佐藤 啓之</dd>
            </div>
            <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <dt className="font-medium text-neutral-500">所在地</dt>
              <dd className="text-neutral-900 md:col-span-2">
                〒980-0802
                <br />
                宮城県仙台市青葉区二日町１７−２９ 菊田ビル2階
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <dt className="font-medium text-neutral-500">設立</dt>
              <dd className="text-neutral-900 md:col-span-2">2023年3月16日</dd>
            </div>
            <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <dt className="font-medium text-neutral-500">資本金</dt>
              <dd className="text-neutral-900 md:col-span-2">1,000,000円</dd>
            </div>
            <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <dt className="font-medium text-neutral-500">事業内容</dt>
              <dd className="text-neutral-900 md:col-span-2">
                写真撮影 / 動画撮影 / ホームページ制作 / AI教育研修
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <dt className="font-medium text-neutral-500">電話番号</dt>
              <dd className="text-neutral-900 md:col-span-2">022-200-6525</dd>
            </div>
            <div className="grid grid-cols-1 gap-4 py-4 md:grid-cols-3">
              <dt className="font-medium text-neutral-500">お問い合わせ</dt>
              <dd className="text-neutral-900 md:col-span-2">
                <a href="mailto:front@sand-sendai.com" className="text-blue-600 hover:underline">
                  front@sand-sendai.com
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* 沿革セクション */}
        <div className="mt-20">
          <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-8 text-neutral-900">
            沿革
          </h2>
          <div className="relative border-l border-neutral-200 ml-4 pl-6 space-y-10">
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900 border border-white" />
              <span className="text-xs font-bold text-neutral-400">2005年</span>
              <h3 className="text-base font-semibold text-neutral-900 mt-1">仙台市内撮影スタジオ入社</h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                主にスタジオでは百貨店広告などを撮影、飲食店出張フード撮影、その他企業HP用撮影、店舗撮影、東北圏内の大学、専門学校のパンフレット撮影、市内モデルエージェンシーコンポジット撮影などを手掛ける。
              </p>
            </div>
            
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900 border border-white" />
              <span className="text-xs font-bold text-neutral-400">2021年</span>
              <h3 className="text-base font-semibold text-neutral-900 mt-1">独立sand photoを開業</h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                仙台市外郭団体写真動画セミナー講師、飲食店や企業の撮影コンサルタント業務、SNS用写真動画運用、県内ハウスメーカーの竣工写真撮影、企業HP撮影、アパレルブランドの商品撮影、東北圏内の大学、専門学校のパンフレット撮影等を得意とする。
              </p>
            </div>
            
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900 border border-white" />
              <span className="text-xs font-bold text-neutral-400">2023年3月</span>
              <h3 className="text-base font-semibold text-neutral-900 mt-1">業務の多角化により、法人化し株式会社SANDを設立</h3>
            </div>
            
            <div className="relative">
              <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900 border border-white" />
              <span className="text-xs font-bold text-neutral-400">2024年10月</span>
              <h3 className="text-base font-semibold text-neutral-900 mt-1">AI事業開始</h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                AI映像制作に携わるのちに法人向けAI教育事業を開始。
              </p>
            </div>
          </div>
        </div>

        {/* アクセス（Google Map）セクション */}
        <div className="mt-20">
          <h2 className="text-xl font-bold border-b border-neutral-200 pb-2 mb-6 text-neutral-900">
            アクセス
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            〒980-0802 宮城県仙台市青葉区二日町１７−２９ 菊田ビル2階（1F: CHUNK BURGER STAND）
          </p>
          <div className="overflow-hidden rounded-xl border border-neutral-200 shadow-sm aspect-video max-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3132.316891040306!2d140.86762397694002!3d38.272320783565256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5f8a29b35bc45f8f%3A0x6bfe7dcdbcfdf50f!2sCHUNK%20BURGER%20STAND!5e0!3m2!1sja!2sjp!4v1717150000000!5m2!1sja!2sjp"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
