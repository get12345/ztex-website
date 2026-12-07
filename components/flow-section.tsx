// components/flow-section.tsx

const steps = [
  {
    label: "STEP 01",
    title: "無料相談（ヒアリング・課題整理）",
    body: "現状のお困りごとや理想の状態をヒアリング。AIで解決できること、クリエイティブで解決できることを整理します。",
  },
  {
    label: "STEP 02",
    title: "設計（目的／KPI／優先順位）",
    body: "「何のためにやるか」を定義し、具体的な数値目標（KPI）と、着手すべき優先順位を明確化した全体設計図を描きます。",
  },
  {
    label: "STEP 03",
    title: "制作・実装（必要領域を一気通貫）",
    body: "AI開発・Web制作・映像制作・マーケティングなど、必要な領域を横断して実装。分断のないシームレスな体験をつくります。",
  },
  {
    label: "STEP 04",
    title: "運用・改善（分析・次の打ち手）",
    body: "リリースして終わりではありません。実際のデータを分析し、改善サイクルを回しながら、成果を最大化させます。",
  },
];

export function FlowSection() {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="section-inner py-10 md:py-14">
        <p className="section-eyebrow">FLOW</p>
        <h2 className="section-title">制作・導入の流れ</h2>

        <ol className="mt-6 space-y-5 text-sm text-neutral-600">
          {steps.map((step) => (
            <li
              key={step.label}
              className="flex flex-col gap-2 border-l-2 border-neutral-300 pl-4 md:flex-row md:gap-4"
            >
              <div className="text-[11px] uppercase tracking-[0.25em] text-neutral-500">
                {step.label}
              </div>
              <div>
                <p className="text-sm text-neutral-900 md:text-base font-medium">
                  {step.title}
                </p>
                <p className="section-description mt-1">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
