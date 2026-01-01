"use client";
import { useEffect, useState } from "react";
import { getMartyrInfo } from "@/lib/martyrApi";
import Reveal from "@/components/Reveal";
import HeroSection from "@/components/home/Hero/HeroSection";
import ArchiveSection from "@/components/home/Archive/ArchiveSection";
import CTASection from "@/components/home/CTA/CTASection";
import LatestSection from "@/components/home/Latest/LatestSection";

const HomePage: React.FC = () => {
  const [stats, setStats] = useState({
    numberOfMartyrs: 0,
    numberOfMissingMartyrs: 0,
    numberOfMassacres: 0,
  });

  useEffect(() => {
    const loadStats = async () => {
      const info = await getMartyrInfo();
      setStats({
        numberOfMartyrs: info.data.numberOfMartyrs,
        numberOfMissingMartyrs: info.data.numberOfMissingMartyrs,
        numberOfMassacres: info.data.numberOfMassacres,
      });
    };
    loadStats();
  }, []);

  return (
    <div>
      {/* 1. xقسم الترحيب  */}
      <HeroSection info={stats} />

      {/* 2. قسم آخر الإضافات */}
      <Reveal>
        <LatestSection />
      </Reveal>

      <hr className="border-t border-[#0B3F3D]/20 max-w-7xl mx-auto" />

      {/* 3. قسم الأرشيف التاريخي */}
      <Reveal>
        <ArchiveSection />
      </Reveal>

      {/* 4. قسم الإضافة والمساهمة */}
      <Reveal>
        <CTASection />
      </Reveal>
    </div>
  );
};

export default HomePage;
