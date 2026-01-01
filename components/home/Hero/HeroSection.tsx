"use client";

import { motion } from "framer-motion";
import { heroContainer, heroItem } from "./animations";
import HeroCounter from "./HeroCounter";

export default function HeroSection({ info }: { info: any }) {
  return (
    <header className="relative overflow-hidden min-h-[calc(100vh-80px)] bg-[#0B3F3D]">
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center opacity-30 bg-[url(/images/ww.webp)]"
      />

      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="show"
        className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col gap-10 text-right"
      >
        <motion.div variants={heroItem}>
          <h1 className="text-6xl font-extrabold text-[#C8A870]">
            توثيق
            <span className="block text-[#F7F7F0]">الذاكرة الوطنية</span>
          </h1>
        </motion.div>

        <motion.div
          variants={heroContainer}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          <HeroCounter label="الشهداء" value={info.numberOfMartyrs} />
          <HeroCounter label="المفقودون" value={info.numberOfMissingMartyrs} />
          <HeroCounter label="المجازر" value={info.numberOfMassacres} />
        </motion.div>
      </motion.div>
    </header>
  );
}
