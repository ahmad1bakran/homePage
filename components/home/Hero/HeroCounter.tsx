"use client";

import { motion } from "framer-motion";
import { counterItem } from "./animations";

export default function HeroCounter({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <motion.div
      variants={counterItem}
      className="bg-white/10 rounded-xl px-4 py-3 text-center shadow-md border border-white/10 backdrop-blur-sm"
    >
      <p className="text-3xl font-extrabold text-[#C8A870]">{value}</p>
      <p className="text-sm text-[#F7F7F0]">{label}</p>
    </motion.div>
  );
}
