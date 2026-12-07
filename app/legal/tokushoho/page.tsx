import { Metadata } from "next";

export const metadata: Metadata = {
    title: "特定商取引法に基づく表記 | 株式会社SAND",
    description: "株式会社SANDの特定商取引法に基づく表記（販売業者、所在地、配送、支払い等）に関するご案内です。",
};

export default function TokushohoPage() {
    return (
        <div className="min-h-screen bg-white text-neutral-900">
            <div className="mx-auto max-w-4xl px-4 py-20 md:px-6 lg:py-28">
                <h1 className="text-2xl font-semibold md:text-3xl">
                    特定商取引法に基づく表記
                </h1>

                <div className="mt-10">
                    <dl className="divide-y divide-neutral-200 border-t border-neutral-200">
                        <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
                            <dt className="font-medium text-neutral-500">販売業者</dt>
                            <dd className="text-neutral-900 md:col-span-2">株式会社SAND</dd>
                        </div>
                        <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
                            <dt className="font-medium text-neutral-500">所在地</dt>
                            <dd className="text-neutral-900 md:col-span-2">
                                〒980-0802
                                <br />
                                宮城県仙台市青葉区二日町１７−２９ 菊田ビル2階
                            </dd>
                        </div>
                        <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
                            <dt className="font-medium text-neutral-500">電話番号</dt>
                            <dd className="text-neutral-900 md:col-span-2">022-200-6525</dd>
                        </div>
                        <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
                            <dt className="font-medium text-neutral-500">メールアドレス</dt>
                            <dd className="text-neutral-900 md:col-span-2">
                                <a href="mailto:front@sand-sendai.com" className="text-blue-600 hover:underline">
                                    front@sand-sendai.com
                                </a>
                            </dd>
                        </div>
                        <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
                            <dt className="font-medium text-neutral-500">販売価格</dt>
                            <dd className="text-neutral-900 md:col-span-2">
                                各サービスページに記載、または個別お見積もりに準じます。
                            </dd>
                        </div>
                        <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
                            <dt className="font-medium text-neutral-500">商品代金以外の必要料金</dt>
                            <dd className="text-neutral-900 md:col-span-2">
                                インターネット接続料金、通信料金、消費税（表示価格は特に断りがない限り税抜価格です）。
                                銀行振込手数料（銀行振込の場合）。
                            </dd>
                        </div>
                        <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
                            <dt className="font-medium text-neutral-500">お支払い方法</dt>
                            <dd className="text-neutral-900 md:col-span-2">
                                銀行振込、クレジットカード決済（Stripe等）
                            </dd>
                        </div>
                        <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
                            <dt className="font-medium text-neutral-500">お支払い時期</dt>
                            <dd className="text-neutral-900 md:col-span-2">
                                契約締結時、または請求書発行後翌月末払い（法人契約の場合）。
                            </dd>
                        </div>
                        <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
                            <dt className="font-medium text-neutral-500">引渡し時期</dt>
                            <dd className="text-neutral-900 md:col-span-2">
                                契約締結後、直ちに（または契約で定めた期間内に）サービス提供を開始します。
                            </dd>
                        </div>
                        <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-3">
                            <dt className="font-medium text-neutral-500">返品・キャンセルについて</dt>
                            <dd className="text-neutral-900 md:col-span-2">
                                デジタルコンテンツおよび役務提供の性質上、原則として返品・返金には応じられません。
                                中途解約については契約書の条項に基づきます。
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    );
}
