"use client";

import LatestMartyrs from "./LatestMartyrs";
import LatestMissing from "./LatestMissing";
import LatestMassacres from "./LatestMassacres";
import Reveal from "@/components/Reveal";

export default function LatestSection() {
  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col gap-2">
        <h2 className="text-4xl font-bold text-[#0B3F3D] text-right">
          آخر التوثيقات
        </h2>
        <p className="text-right text-gray-600">
          أحدث ما أُضيف إلى الأرشيف من الشهداء والمفقودين والمجازر.
        </p>
      </div>

      <div className="space-y-8">
        {/* شهداء */}
        <Reveal delay={0}>
          <LatestMartyrs />
        </Reveal>

        {/* مفقودون */}
        <Reveal delay={0.1}>
          <LatestMissing />
        </Reveal>

        {/* مجازر */}
        <Reveal delay={0.2}>
          <LatestMassacres />
        </Reveal>
      </div>
    </section>
  );
}
