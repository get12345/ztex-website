"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { X, Play, ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";

interface Plan {
  name: string;
  price: string;
  tag: string;
  features: string[];
}

interface FAQ {
  question: string;
  answer: string;
}

interface ServiceFooterSectionsProps {
  serviceId: string;
}

export function ServiceFooterSections({ serviceId }: ServiceFooterSectionsProps) {
  const [isGlaftOpen, setIsGlaftOpen] = useState(false);

  // 1. Service Specific Pricing data
  let pricingPlans: Plan[] = [];
  if (serviceId === "video") {
    pricingPlans = [
      {
        name: "写真撮影プラン",
        price: "¥80,000〜",
        tag: "メニュー撮影・店舗外観内観など",
        features: ["プロフォトグラファー派遣", "自社スタジオ利用可", "レタッチ済データ納品 (カット数応相談)"],
      },
      {
        name: "ショート映像・SNS動画プラン",
        price: "¥150,000〜",
        tag: "縦型動画やサービス紹介動画向け",
        features: ["SNS動画企画・構成", "撮影ディレクション (半日)", "テロップ・BGM・短編編集"],
      },
      {
        name: "ブランドムービー・採用映像",
        price: "¥400,000〜",
        tag: "企業の魅力をしっかり伝え切る本格ムービー",
        features: ["ストーリー・構成プランニング", "シネマティック終日撮影 (ドローン対応可)", "編集・ナレーション手配・二次利用ライセンス"],
      },
    ];
  } else if (serviceId === "youtube") {
    pricingPlans = [
      {
        name: "YouTube開設サポート",
        price: "¥150,000〜",
        tag: "初期設計からスタートラインの構築まで",
        features: ["コンセプト・ターゲット設計", "チャンネルロゴ・ヘッダーデザイン", "投稿・運用レギュレーション作成"],
      },
      {
        name: "動画運用代行 (月4本)",
        price: "¥250,000〜 / 月",
        tag: "基本的な投稿頻度を維持したい企業向け",
        features: ["構成企画案作成", "高クオリティ編集・サムネイル制作", "タグ・タイトル最適化・投稿作業代行"],
      },
      {
        name: "一気通貫伴走プラン (月8本)",
        price: "¥450,000〜 / 月",
        tag: "YouTubeを本格的な採用・集客の柱に",
        features: ["月2回出張撮影 (仙台近郊)", "企画構成・サムネイル・全動画編集", "アナリティクス月例分析レポート"],
      },
    ];
  } else if (serviceId === "web") {
    pricingPlans = [
      {
        name: "集客LP・採用LP",
        price: "¥250,000〜",
        tag: "1ページに強みを凝縮しCVRを最大化",
        features: ["原稿作成・構成案設計", "完全オリジナルデザイン", "スマートフォン最適化・SEO初期設計"],
      },
      {
        name: "採用サイト (CMS構築)",
        price: "¥500,000〜",
        tag: "会社の魅力発信と求人管理を両立",
        features: ["求人要項管理機能 (CMS)", "社員インタビューなどのコンテンツ追加可", "ビジュアル連携・導線最適化"],
      },
      {
        name: "フルカスタムコーポレート",
        price: "個別お見積もり",
        tag: "独自のブランディングと機能連携",
        features: ["要件定義・戦略立案から伴走", "リッチアニメーション・3D表現対応", "システム・API等との各種連携"],
      },
    ];
  } else {
    // Default AI or Automation pricing
    pricingPlans = [
      {
        name: "AI・自動化 PoCプラン",
        price: "¥150,000〜",
        tag: "まずは小さな業務の自動化から検証",
        features: ["業務ヒアリング・フロー整理 (90分)", "n8nなどを用いた簡易自動化フロー構築", "2週間の試用・チューニング期間"],
      },
      {
        name: "自動化フロー・AIアシスタント実装",
        price: "¥400,000〜",
        tag: "実業務のフローを本格自動化",
        features: ["複数ツール間API連携 (LINE/Slack/Notion等)", "RAG（自社データ参照）連携AIチャット構築", "マニュアル提供・現場向け勉強会"],
      },
      {
        name: "AI研修・リスキリング",
        price: "個別お見積もり",
        tag: "社内のAI活用スキルを全社的に引き上げる",
        features: ["現状スキルアセスメント", "実践的ハンズオン研修プログラム", "自律的な改善フロー伴走コンサルティング"],
      },
    ];
  }

  // 2. Service Specific FAQs
  let faqs: FAQ[] = [];
  if (serviceId === "video") {
    faqs = [
      {
        question: "Q1. 撮影場所はどこになりますか？",
        answer: "仙台市内の弊社提携スタジオのほか、全国各地への出張撮影も対応しております。詳細なロケ地選定やスタジオ手配についてもお気軽にご相談ください。",
      },
      {
        question: "Q2. 納品までの期間はどのくらいですか？",
        answer: "撮影内容や規模により前後しますが、写真撮影は通常1〜2週間、映像制作は構成決定から3〜4週間程度で初校をお戻しいたします。お急ぎの場合は調整可能ですので事前にお申し付けください。",
      },
      {
        question: "Q3. 撮影だけでなく、WEBサイトやパンフレットでの活用方法も相談できますか？",
        answer: "はい、SANDではWeb制作やマーケティング支援を一気通貫で行っております。撮った素材の魅力を最大化するレイアウトや導線設計を含めてご提案可能です。",
      },
    ];
  } else if (serviceId === "youtube") {
    faqs = [
      {
        question: "Q1. チャンネルの立ち上げから相談できますか？",
        answer: "はい、アカウント設計からロゴ・ヘッダー作成、ターゲット設定、運用マニュアル構築まで全てサポートいたしますので、未経験の企業様でも安心して開始いただけます。",
      },
      {
        question: "Q2. 動画の企画や出演者の手配はどうすればいいですか？",
        answer: "企画や構成台本は弊社が作成します。出演については、自社の強みや信頼性を伝えるために社員様や役員様のご出演を推奨しておりますが、必要に応じてナレーターやキャストの手配も可能です。",
      },
      {
        question: "Q3. 効果検証やアナリティクスの見方が分かりません。",
        answer: "毎月のミーティングにて、単なる再生回数だけでなく『どの動画から何名採用エントリーや問い合わせがあったか』『視聴維持率はどこで落ちているか』を詳細に分析し、改善策をセットで提案いたします。",
      },
    ];
  } else if (serviceId === "web") {
    faqs = [
      {
        question: "Q1. 制作期間はどのくらいかかりますか？",
        answer: "一般的なLP（ランディングページ）で約1〜1.5ヶ月、CMS構築や複数ページのオリジナルサイトで2〜3ヶ月程度が目安となります。お急ぎの場合は特急プラン等もご相談に応じます。",
      },
      {
        question: "Q2. デザインのみ、またはコーディングのみの依頼は可能ですか？",
        answer: "はい、可能です。お客様の社内デザイナー様が作成したデータを元にしたフロントエンド構築や、逆にデザインのみの提供など、制作体制に応じて柔軟にお手伝いいたします。",
      },
      {
        question: "Q3. 納品後の更新や運用保守はお願いできますか？",
        answer: "はい。お知らせの追加やテキスト変更が簡単に行えるCMS（WordPress/Next.js等）を構築するほか、納品後のサーバー管理や軽微な修正に対応する保守プランもご用意しております。",
      },
    ];
  } else {
    faqs = [
      {
        question: "Q1. ITやAIの専門知識が社内になくても進められますか？",
        answer: "はい、全く問題ありません。専門用語を使わず、現在の手作業がどのように楽になるかを具体的に可視化しながら、ステップバイステップで設計を進めていきます。",
      },
      {
        question: "Q2. 導入したシステムやAIツールは、社内でメンテナンス可能ですか？",
        answer: "はい。SANDでは将来的な内製化を見据え、変更が容易なノーコードツール（n8n等）をベースにした自動化を推奨しています。操作レクチャーやマニュアルも納品時に合わせて提供します。",
      },
      {
        question: "Q3. ChatGPT等を実業務に使う際、セキュリティ（情報漏洩）は大丈夫ですか？",
        answer: "入力データがモデル学習に利用されない商用APIの活用や、適切なアクセス制御を行ったセキュアな環境を構築します。データプライバシーに配慮した設計を行いますのでご安心ください。",
      },
    ];
  }

  // 3. YouTube specific shared items
  const youtubeVideos = [
    {
      id: "8VFme5Go-74",
      title: "【採用】企業の魅力・働く人の声を届けるドキュメンタリー",
      url: "https://youtu.be/8VFme5Go-74?si=80XlBEb3kvaC2xeu",
    },
    {
      id: "_foZMZXYgzM",
      title: "【採用】事業紹介・密着ドキュメンタリー",
      url: "https://youtu.be/_foZMZXYgzM?si=xXkBR8SIk0JNSQ-S",
    },
    {
      id: "M9h_wi3a5CQ",
      title: "【PR】オフィスツアー・カルチャー紹介",
      url: "https://youtu.be/M9h_wi3a5CQ?si=nIaVV1pJ3M8Yxdch",
    },
    {
      id: "AyZeerN4Z38",
      title: "【PR】代表メッセージ・創業ストーリー",
      url: "https://youtu.be/AyZeerN4Z38?si=TblzHqke9HSW-8st",
    },
  ];

  return (
    <div className="mt-16 md:mt-24 space-y-16 md:space-y-24">
      
      {/* ========================================================================= */}
      {/* 1. ACHIEVEMENTS SECTION (実績) */}
      {/* ========================================================================= */}
      <section className="border-t border-neutral-200 pt-16">
        <p className="section-eyebrow">WORKS</p>
        <h2 className="section-title mb-8">制作実績</h2>

        {/* Video Service - GLAFT Card */}
        {serviceId === "video" && (
          <div className="grid gap-6 sm:grid-cols-1 max-w-xl">
            <div 
              onClick={() => setIsGlaftOpen(true)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50/50 p-6 transition-all hover:bg-neutral-50 hover:shadow-md"
            >
              <div className="aspect-video w-full overflow-hidden rounded-2xl bg-neutral-100">
                {/* WordPress visual image */}
                <img 
                  src="https://sand-sendai.com/wp-content/uploads/2024/01/20210903_0038.jpg" 
                  alt="株式会社GLAFT様 実績撮影" 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback visual if URL doesn't load
                    e.currentTarget.src = "/images/kouseido.jpeg";
                  }}
                />
              </div>
              <div className="mt-4 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  FOOD PHOTOGRAPHY / MOVIE
                </span>
                <h3 className="text-lg font-bold text-neutral-900 group-hover:text-black">
                  株式会社GLAFT様
                </h3>
                <p className="text-sm text-neutral-600 line-clamp-2">
                  「想いをカタチにしてもらえることが一番の魅力です」メニュー・店舗外観内観などの高品質写真撮影＆プロモーション動画制作。
                </p>
                <span className="inline-flex items-center text-xs font-semibold text-neutral-900 group-hover:underline">
                  詳細を見る <ArrowRight className="ml-1 h-3 w-3" />
                </span>
              </div>
            </div>
          </div>
        )}

        {/* YouTube Service - 4 Thumbnail grid + Featured produce */}
        {serviceId === "youtube" && (
          <div className="space-y-12">
            <div>
              <p className="text-xs text-neutral-500 mb-6 font-medium">公開実績（YouTubeチャンネルより抜粋）</p>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {youtubeVideos.map((video) => (
                  <a 
                    key={video.id}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all hover:shadow-md"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-neutral-900">
                      <img 
                        src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md group-hover:scale-110 transition-transform">
                          <Play className="h-4 w-4 fill-black text-black ml-0.5" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                      <p className="text-xs font-semibold text-neutral-800 line-clamp-2 group-hover:text-black">
                        {video.title}
                      </p>
                      <span className="inline-flex items-center text-[10px] text-neutral-500 group-hover:text-neutral-900">
                        YouTubeで再生する <ExternalLink className="ml-1 h-2.5 w-2.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Other pages - Default dynamic Case study */}
        {serviceId !== "video" && serviceId !== "youtube" && (
          <div className="grid gap-6 md:grid-cols-2 max-w-3xl">
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50/50 p-6">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                PRODUCE ACHIEVEMENT
              </span>
              <h3 className="mt-2 text-base font-bold text-neutral-900">
                大手サービス業・クリニック様
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                業務自動化（n8n導入）や公式LINEチャットボット構築により、お問い合せ対応工数を約80%削減し、生産性の向上に貢献。
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50/50 p-6">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                EDUCATION ACHIEVEMENT
              </span>
              <h3 className="mt-2 text-base font-bold text-neutral-900">
                地元中堅企業・スタートアップ様
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                全社的AIリスキリング研修により、現場担当者が独自に生成AIツールを使いこなす体制づくりを支援し、内製化に成功。
              </p>
            </div>
          </div>
        )}
      </section>

      {/* ========================================================================= */}
      {/* 2. PRICING SECTION (料金体系) */}
      {/* ========================================================================= */}
      <section className="border-t border-neutral-200 pt-16">
        <p className="section-eyebrow">PRICING</p>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-8">
          <h2 className="section-title">料金体系</h2>
          <p className="section-description max-w-md">
            ※費用は要件や規模によって変動します。お客様の現在の課題や体制をヒアリングの上、個別にお見積もりをご提案いたします。
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pricingPlans.map((plan, idx) => (
            <Card
              key={plan.name}
              className={`border-neutral-200 bg-white text-neutral-900 shadow-sm transition-all hover:shadow-md ${
                idx === 1 ? "ring-2 ring-neutral-900" : ""
              }`}
            >
              <CardHeader className="space-y-2">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                  {plan.name}
                </span>
                <CardTitle className="text-xl font-bold">{plan.price}</CardTitle>
                <p className="text-xs text-neutral-500">{plan.tag}</p>
              </CardHeader>
              <CardContent className="space-y-4 pt-0">
                <ul className="space-y-2 text-xs text-neutral-600 border-t border-neutral-100 pt-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <span className="mr-1.5 text-neutral-400">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. Q&A SECTION (よくあるご質問) */}
      {/* ========================================================================= */}
      <section className="border-t border-neutral-200 pt-16">
        <p className="section-eyebrow">Q&A</p>
        <h2 className="section-title mb-8">よくあるご質問</h2>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-item-${idx}`}
                className="border border-neutral-200 bg-white px-5 rounded-xl transition-colors shadow-sm"
              >
                <AccordionTrigger className="text-left text-sm font-semibold text-neutral-950 py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-xs md:text-sm text-neutral-600 leading-relaxed pb-5 whitespace-pre-line border-t border-neutral-50/50 pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. INQUIRY/CONTACT SECTION (お問合せ) */}
      {/* ========================================================================= */}
      <section className="border-t border-neutral-200 pt-16 pb-8">
        <div className="rounded-3xl bg-neutral-900 text-white p-8 md:p-12 text-center space-y-6">
          <div className="space-y-2 max-w-xl mx-auto">
            <span className="text-[10px] font-bold tracking-[0.25em] text-neutral-400 uppercase">CONTACT</span>
            <h3 className="text-2xl font-bold md:text-3xl">
              無料相談・お見積もりはこちらから
            </h3>
            <p className="text-neutral-400 text-xs md:text-sm leading-relaxed">
              現状の課題整理や、どのサービスが適しているかのご案内から承ります。お気軽にご相談ください。
            </p>
          </div>
          <div>
            <Button
              asChild
              className="h-12 rounded-full bg-white px-8 text-sm font-semibold text-black hover:bg-neutral-200 transition-all hover:scale-105"
            >
              <Link href="/contact">
                お問い合わせフォームへ
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* GLAFT TESTIMONIAL MODAL DIALOG */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isGlaftOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsGlaftOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Dialog Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white p-6 md:p-8 shadow-2xl z-10"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsGlaftOpen(false)}
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                    WORKS DETAIL
                  </span>
                  <h3 className="text-2xl font-bold text-neutral-900 mt-1">
                    株式会社GLAFT様
                  </h3>
                </div>

                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-neutral-100 border border-neutral-100">
                  <img 
                    src="https://sand-sendai.com/wp-content/uploads/2024/01/20210903_0038.jpg" 
                    alt="株式会社GLAFT様 撮影実績" 
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/images/kouseido.jpeg";
                    }}
                  />
                </div>

                <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
                  <div className="border-l-4 border-neutral-900 pl-4 py-1 italic font-medium text-neutral-800 bg-neutral-50/50 pr-2 rounded-r-lg">
                    「想いをカタチにしてもらえることが一番の魅力です」
                  </div>

                  <div className="grid gap-2 border-y border-neutral-100 py-4 text-xs md:text-sm">
                    <div className="flex">
                      <span className="w-24 font-semibold text-neutral-500">クライアント</span>
                      <span className="flex-1 text-neutral-950 font-medium">株式会社GLAFT様</span>
                    </div>
                    <div className="flex">
                      <span className="w-24 font-semibold text-neutral-500">事業内容</span>
                      <span className="flex-1 text-neutral-800">
                        飲食店の運営（「油そば専門店はてな」「仙臺油そば はてなプラス」「萩ノ宮製麺所」など）、製造卸業、買い取り業
                      </span>
                    </div>
                    <div className="flex">
                      <span className="w-24 font-semibold text-neutral-500">制作・撮影内容</span>
                      <span className="flex-1 text-neutral-800">
                        各ブランド店舗の看板メニューの物撮り（シグネチャーである油そば・ラーメンの質感撮影）、新規出店時の店舗外観・内観の撮影、SNS用プロモーション動画制作。
                      </span>
                    </div>
                    <div className="flex">
                      <span className="w-24 font-semibold text-neutral-500">公式サイト</span>
                      <span className="flex-1">
                        <a 
                          href="https://glaft-sendai.com/" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-flex items-center text-blue-600 hover:underline gap-1"
                        >
                          https://glaft-sendai.com/ <ExternalLink className="h-3 w-3" />
                        </a>
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-neutral-900">ご評価・撮影の成果について</h4>
                    <p className="text-xs md:text-sm text-neutral-600">
                      「料理の盛り付けやトッピングの瑞々しさ、湯気の演出に至るまで、単にきれいな写真というだけでなく『本当にお客様が食べたくなるような、食欲を刺激する質感』を徹底的に追求して撮影してくださいました。
                      事前ヒアリングで私たちのブランドコンセプトや料理に込めた想いを深く汲み取って提案してくださるため、信頼してお任せできています。
                      撮影した高品質な写真は、店舗のメニューブックはもちろん、ホームページやSNS等の多用途で活用し、売上貢献・ブランディングに繋がっています。」
                    </p>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button 
                    onClick={() => setIsGlaftOpen(false)}
                    variant="outline" 
                    className="h-10 rounded-full text-xs font-semibold"
                  >
                    閉じる
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
