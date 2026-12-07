import Image from "next/image";

export function MissionSection() {
  return (
    <section id="mission" className="relative border-b border-neutral-200 overflow-hidden bg-white">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/mission.png"
          alt="Mission Background"
          fill
          className="object-cover opacity-10" // Reduced opacity for light theme
        />
        <div className="absolute inset-0 bg-white/80" /> {/* Changed overlay to white */}
      </div>

      <div className="section-inner py-10 md:py-14">
        <div className="space-y-6">
          <div>
            <p className="section-eyebrow">MISSION</p>
            <h2 className="section-title">
              小さな信頼を積み、
              <br />
              大きな挑戦を共に
            </h2>
            <p className="section-description mt-6 max-w-2xl">
              私たちは、一度きりの成果ではなく、<br className="hidden md:inline" />
              日々の小さな改善と誠実な伴走を積み重ねることで、<br className="hidden md:inline" />
              企業の大きな挑戦を支えるパートナーであり続けます。
            </p>
          </div>

          <div className="grid gap-6 text-sm text-neutral-600 md:grid-cols-2 md:text-base pt-4">
            <div className="space-y-3 p-4 border border-neutral-200 bg-neutral-50 rounded-lg">
              <h3 className="text-sm font-bold text-neutral-900 md:text-base">
                1. 変化を恐れない
              </h3>
              <p className="text-xs md:text-sm leading-relaxed text-neutral-600">
                技術の進化や市場の変化をポジティブに捉え、<br />
                常に新しい可能性に挑戦し続けます。
              </p>
            </div>

            <div className="space-y-3 p-4 border border-neutral-200 bg-neutral-50 rounded-lg">
              <h3 className="text-sm font-bold text-neutral-900 md:text-base">
                2. 圧倒的な当事者意識
              </h3>
              <p className="text-xs md:text-sm leading-relaxed text-neutral-600">
                お客様の課題を自分事として捉え、<br />
                期待を超える成果にこだわり抜きます。
              </p>
            </div>

            <div className="space-y-3 p-4 border border-neutral-200 bg-neutral-50 rounded-lg">
              <h3 className="text-sm font-bold text-neutral-900 md:text-base">
                3. 理想から逆算し、伴走する
              </h3>
              <p className="text-xs md:text-sm leading-relaxed text-neutral-600">
                目先の手法にとらわれず、あるべき姿を描き、<br />
                そこに至るプロセスを共に歩みます。
              </p>
            </div>

            <div className="space-y-3 p-4 border border-neutral-200 bg-neutral-50 rounded-lg">
              <h3 className="text-sm font-bold text-neutral-900 md:text-base">
                4. 魅力を引き出す
              </h3>
              <p className="text-xs md:text-sm leading-relaxed text-neutral-600">
                企業やサービスの隠れた価値を見つけ出し、<br />
                デザインと技術の力で最大化します。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}