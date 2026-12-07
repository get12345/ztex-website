export const newsItems = [
    {
        date: "2024.09.06",
        title: "事務所移転のお知らせ",
        category: "INFO",
        content: `平素は格別のご高配を賜り厚く御礼申し上げます。
さて、このたび営業拠点を仙台市青葉区二日町に移転させていただく事となりました。
これを機に気持ちを新たに、より一層社業に専心する所存でございます。
今後とも倍旧のお引き立てを賜りますようお願い申し上げます。

【移転先事務所】
〒980-0802 宮城県仙台市青葉区二日町１７−２９ 菊田ビル2F
※電話番号等の変更はありません。

【移転先業務開始日】
2024年9月4日`,
    },
    {
        date: "2024.04.01",
        title: "コーポレートサイトをリニューアルいたしました",
        category: "INFO",
        content: "平素より格別のご愛顧を賜り、誠にありがとうございます。この度、コーポレートサイトをリニューアルいたしました。より見やすく、分かりやすく情報をお届けできるよう取り組んでまいります。今後とも何卒よろしくお願い申し上げます。",
    },
];

export const servicesData = [
    {
        title: "AI業務改善",
        body: "ChatGPTやAPI活用による業務自動化・効率化。",
        href: "/services/automation",
        image: "/images/jidouka.jpeg", // Placeholder or reuse existing
        features: [
            "業務フローの可視化",
            "ノーコード自動化実装",
            "API連携",
        ],
    },
    {
        title: "Web制作",
        body: "採用・集客に特化した、成果直結型のWebサイト制作。",
        href: "/services/web",
        image: "/images/media.jpeg", // Placeholder
        features: [
            "採用サイト制作",
            "集客用LP制作",
            "CMS構築",
        ],
    },
    {
        title: "撮影・映像制作",
        body: "企業の魅力を引き出す、高品質な実写映像制作。",
        href: "/services/video",
        image: "/images/kouseido.jpeg", // Placeholder
        features: [
            "企業PV・CM制作",
            "インタビュー撮影",
            "ドローン空撮",
        ],
    },
    {
        title: "YouTube運用",
        body: "企画から撮影・編集・分析まで、チャンネル成長を支援。",
        href: "/services/youtube",
        image: "/images/media.jpeg", // Placeholder
        features: [
            "チャンネル設計",
            "動画編集・サムネイル",
            "アナリティクス分析",
        ],
    },
    {
        title: "AI映像",
        body: "生成AIを活用した、新時代の映像表現とコスト削減。",
        href: "/services/ai-video",
        image: "/images/media.jpeg", // Placeholder
        features: [
            "AI動画生成",
            "アバター生成",
            "多言語吹き替え",
        ],
    },
    {
        title: "ライブコマース支援",
        body: "リアルタイムで商品を売る、次世代の販促支援。",
        href: "/services/live-commerce",
        image: "/images/media.jpeg", // Placeholder
        features: [
            "配信企画・台本",
            "キャスティング",
            "配信オペレーション",
        ],
    },
];

export const casesData = [
    {
        label: "美容サロン・クリニック",
        title: "公式LINE × AIチャットボット導入",
        issue: "予約対応・問合せ対応にスタッフの工数が取られ、施術に集中できない。",
        measure: "LINE公式アカウントと連携したAIチャットボットを導入。",
        effect: "受付対応時間 月40時間削減 / 予約忘れ防止でキャンセル率15%改善",
        image: "/images/biyou.png",
    },
    {
        label: "不動産・店舗ビジネス",
        title: "SNS自動投稿・運用自動化",
        issue: "物件情報の発信頻度を増やしたいが、投稿作成の手間がかかりすぎる。",
        measure: "物件DBからAIが紹介文・画像を生成し、Instagram/Xへ自動投稿。",
        effect: "運用担当者の工数ほぼゼロ / SNS経由の問合せ倍増",
        image: "/images/hudousan.png",
    },
    {
        label: "クリエイター・制作会社",
        title: "画像生成におけるモデルMix・LoRA",
        issue: "複数クリエイター間でのトンマナ統一が難しく、修正コストが嵩む。",
        measure: "自社専用の画風・キャラを学習させたLoRAモデルを開発・配布。",
        effect: "制作物のクオリティ統一 / 素材制作効率の飛躍的向上",
        image: "/images/kojin.png",
    },
    {
        label: "AI開発・エンジニアリング",
        title: "プロンプト詳細設計・最適化",
        issue: "AI導入したが、回答精度が低く現場で使われない（ハルシネーション等）。",
        measure: "業務特有の制約条件を組み込んだ高度なプロンプト設計とRAG実装。",
        effect: "実務で使える高精度AIアシスタントの構築 / 現場定着",
        image: "/images/model.png",
    },
    {
        label: "法人・組織",
        title: "n8n活用・社内リスキリング",
        issue: "DX推進といっても、現場にITスキルがなくツールが定着しない。",
        measure: "ノーコードツール「n8n」のハンズオン研修と内製化支援。",
        effect: "現場社員が自ら業務自動化を実現 / 自律的改善文化の醸成",
        image: "/images/traning.png",
    },
    {
        label: "営業・カスタマーサクセス",
        title: "商談インテリジェンス・自動応答",
        issue: "商談準備や議事録、フォローメール作成に時間がかかり、商談数が伸びない。",
        measure: "商談前情報収集、議事録・To-Do・メール下書き自動生成フロー構築。",
        effect: "事務作業大幅削減 / 営業活動の質・量最大化",
        image: "/images/sales_flow.png",
    },
    {
        label: "経理・バックオフィス",
        title: "請求書・見積書の自動解析＆連携",
        issue: "非定型帳票や手書き書類の手入力・確認作業が大きな負担。",
        measure: "マルチモーダルAIによる高精度OCRと基幹システムへのAPI自動連携。",
        effect: "月末経理処理時間 80%削減 / 入力ミスゼロ化",
        image: "/images/invoice_ocr.png",
    },
    {
        label: "カスタマーサポート",
        title: "高精度メール自動応答・ドラフト作成",
        issue: "問い合わせ対応の品質にバラつきがあり、一次回答も遅れがち。",
        measure: "過去履歴・FAQ参照型AIによる自動タグ付け＆返信ドラフト生成。",
        effect: "一次応答時間 数分に短縮 / 顧客満足度向上",
        image: "/images/email_ai.png",
    },
];
