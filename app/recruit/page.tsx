import { Metadata } from "next";

export const metadata: Metadata = {
  title: "RECRUIT | 株式会社SAND",
  description: "株式会社SANDの採用情報。小さな信頼を積み、大きな挑戦を共に。テクノロジーを駆使して企業の挑戦を支える総合ディレクターを募集します。",
};

export default function RecruitPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="section-inner py-16 md:py-20">
        <p className="section-eyebrow">RECRUIT</p>

        <h1 className="mt-3 text-3xl font-semibold md:text-4xl">
          採用情報
        </h1>

        <div className="mt-16 space-y-24">
          {/* PHILOSOPHY */}
          <section>
            <h2 className="mb-6 text-2xl font-bold border-b pb-4">PHILOSOPHY</h2>
            <div className="space-y-4 text-neutral-700 leading-relaxed text-sm md:text-base">
              <p className="text-xl font-bold text-neutral-900 mb-6">
                小さな信頼を積み、大きな挑戦を共に。
              </p>
              <p>
                私たちは、一度きりの成果ではなく、日々の小さな改善と誠実な伴走を積み重ねることで、<br className="hidden md:block" />
                企業の大きな挑戦を支えるパートナーであり続けたいと考えています。
              </p>
              <p>
                現在は「創造は、知性で加速する」を掲げ、従来の制作の枠を超え、<br className="hidden md:block" />
                AIによる業務改善やライブコマース支援など、テクノロジーを駆使した多角的なソリューションを提供しています。<br />
                変化を恐れず、技術の力でお客様の隠れた価値を見つけ出し、最大化させていく。<br className="hidden md:block" />
                この新しいステージを共に牽引する「総合ディレクター」を募集します。
              </p>
            </div>
          </section>

          {/* JOIN THE TEAM */}
          <section>
            <h2 className="mb-6 text-2xl font-bold border-b pb-4">JOIN THE TEAM</h2>
            <ul className="space-y-4 text-neutral-700 leading-relaxed text-sm md:text-base list-disc list-inside">
              <li>圧倒的な当事者意識を持ち、お客様の課題を自分事として捉え、期待を超える成果にこだわり抜ける方</li>
              <li>理想から逆算し、目先の手法にとらわれずにお客様と誠実に伴走できる方</li>
              <li>技術の進化や市場の変化をポジティブに捉え、常に新しい可能性に挑戦し続けられる方</li>
              <li>「デザイン×知性」をコンセプトに、AI・Web・映像・SNSを組み合わせた全体最適なディレクションに関心のある方</li>
              <li>クライアントの「魅力」を引き出し、ビジネスの成果へと繋げることに喜びを感じる方</li>
            </ul>
          </section>

          {/* WORK STYLE & INFO */}
          <section>
            <h2 className="mb-6 text-2xl font-bold border-b pb-4">WORK STYLE & INFO</h2>
            <dl className="divide-y divide-neutral-200 border-t border-neutral-200">
              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">職種</dt>
                <dd className="text-neutral-700 md:col-span-3">総合ディレクター（プロジェクトマネージャー）</dd>
              </div>
              
              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">仕事内容</dt>
                <dd className="text-neutral-700 md:col-span-3 space-y-3">
                  <p>クライアントの課題ヒアリングから、戦略立案、<br className="hidden md:block" />プロジェクト全体の進行管理、納品までを一貫して担当します。</p>
                  <p>以下の多様なサービスを統合し、<br className="hidden md:block" />最適な解決策をプロデュースします。</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>AI業務改善：ChatGPTやAPIを活用した業務自動化・効率化の提案</li>
                    <li>Web制作：採用・集客に特化した成果直結型サイトのディレクション</li>
                    <li>撮影・映像制作：高品質な実写PVから生成AIを駆使した新時代の映像表現まで</li>
                    <li>YouTube・ライブコマース支援：企画、運用、配信のトータルサポート</li>
                  </ul>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">応募資格</dt>
                <dd className="text-neutral-700 md:col-span-3 space-y-4">
                  <p>クリエイティブ業界またはIT・広告業界での<br className="hidden md:block" />ディレクション実務経験（3年以上）</p>
                  <div>
                    <p className="font-bold mb-2">＜求める人物像＞</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>「創造を、知性で加速する」というビジョンに共感し、自ら学び続けられる方</li>
                      <li>戦略やブランディングの視点を持ち、モノづくりに取り組める方</li>
                      <li>社内外での円滑なコミュニケーションを大切にできる方</li>
                    </ul>
                  </div>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">歓迎するスキル</dt>
                <dd className="text-neutral-700 md:col-span-3 space-y-2">
                  <ul className="list-disc pl-5 space-y-2">
                    <li>最新のAIツール（ChatGPT, Midjourney等）の実務活用スキル</li>
                    <li>デジタルマーケティング、SNS運用の戦略設計経験</li>
                    <li>外部パートナーやクリエイターとのチームマネジメント経験</li>
                  </ul>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">勤務先</dt>
                <dd className="text-neutral-700 md:col-span-3">
                  株式会社SAND 仙台オフィス<br />
                  〒980-0802 宮城県仙台市青葉区二日町17-29 菊田ビル2階
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">雇用形態</dt>
                <dd className="text-neutral-700 md:col-span-3">正社員（試用期間あり）</dd>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">給与目安</dt>
                <dd className="text-neutral-700 md:col-span-3 space-y-2">
                  <p>3,000,000円/年〜</p>
                  <p className="text-sm">（※賞与込。年齢・スキル・実務経験年数によって変動します）</p>
                  <p>昇給年1回・賞与年2回</p>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">待遇・福利厚生</dt>
                <dd className="text-neutral-700 md:col-span-3">
                  交通費全額支給、<br className="md:hidden" />
                  各種社会保険完備（健康・介護・厚生年金等）
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">勤務時間</dt>
                <dd className="text-neutral-700 md:col-span-3">10:00〜19:00（休憩1時間） ※時間外労働あり</dd>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">休日・休暇</dt>
                <dd className="text-neutral-700 md:col-span-3">土曜、日曜、祝日、年末年始、夏期、産前産後、育児、介護、慶弔</dd>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">応募書類</dt>
                <dd className="text-neutral-700 md:col-span-3 space-y-2">
                  <p>①履歴書</p>
                  <p>②ポートフォリオ（過去のプロジェクト実績や担当領域がわかる資料）</p>
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-4">
                <dt className="font-medium text-neutral-900">応募方法</dt>
                <dd className="text-neutral-700 md:col-span-3">
                  指定のメールアドレス（<a href="mailto:front@sand-sendai.com" className="text-blue-600 hover:underline">front@sand-sendai.com</a>）まで書類をお送りください。
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
