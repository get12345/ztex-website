// components/strengths-section.tsx

const strengths = [
  {
    title: "1. AI × クリエイティブを一気通貫で設計し、理想から逆算する",
    body: "SANDは、仕組みづくり（AI・導線設計）と、伝える表現（Web・映像）を分断せずに設計します。\n制作から入るのではなく、目的・KPI・優先順位を整理し、「成果が出る順番」から逆算。\n部分最適ではなく、全体として成果につながる設計を行います。",
  },
  {
    title: "2. 納品で終わらない、伴走型の支援体制",
    body: "私たちは、つくって終わりの支援は行いません。\n制作後の運用・改善・定着までを前提に関わり、成果が一時的で終わらず、続く状態を一緒につくります。",
  },
  {
    title: "3. 「小さな信頼」を積み重ねる姿勢",
    body: "一度きりの取引ではなく、長く信頼されるパートナーであることを大切にしています。\n誠実な提案、丁寧な対話、小さな約束を守り続けること。\nその積み重ねこそが、大きな成果につながると考えています。",
  },
];

export function StrengthsSection() {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="section-inner py-10 md:py-14">
        <p className="section-eyebrow">ADVANTAGE</p>
        <h2 className="section-title">SAND が選ばれる理由</h2>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {strengths.map((item) => (
            <div
              key={item.title}
              className="space-y-3 border-l-2 border-neutral-300 pl-4"
            >
              <h3 className="text-sm font-medium text-neutral-900 md:text-base">
                {item.title}
              </h3>
              <p className="section-description text-xs md:text-sm whitespace-pre-line">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
