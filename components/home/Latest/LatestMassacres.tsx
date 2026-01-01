"use client";

import ListCard from "@/components/cards";
import { getAllMassacres, GetMassacre } from "@/lib/massacreApi";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function LatestMassacres() {
  const [loading, setLoading] = useState(true);
  const [massacres, setMassacres] = useState<GetMassacre[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const masRes = await getAllMassacres(3, 1);
        setMassacres(masRes.data.massacres || []);
      } catch (err) {
        console.error("Failed to load home data", err);
      }
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div className="rounded-2xl border border-[#0B3F3D]/10 shadow-xl bg-white overflow-hidden">
      <div className="px-6 py-4 bg-[#0B3F3D] text-[#F7F7F0] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#C8A870]" />
          <h3 className="text-2xl font-extrabold">آخر المجازر المضافة</h3>
        </div>
        <Link
          href="/massacres"
          className="text-sm font-semibold text-[#C8A870] hover:text-amber-300"
        >
          عرض الكل →
        </Link>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
        {loading
          ? Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={`massacre-skel-${idx}`}
                className="p-4 border border-gray-200 rounded-lg shadow-sm animate-pulse bg-gray-50"
              >
                <div className="h-6 w-3/4 bg-gray-200 rounded mb-3" />
                <div className="h-4 w-1/2 bg-gray-200 rounded mb-2" />
                <div className="h-5 w-24 bg-gray-200 rounded" />
              </div>
            ))
          : massacres.map((m) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
              >
                <ListCard
                  key={m._id || m.name}
                  title={m.name}
                  date={m.startDate}
                  link={`/massacres/${m._id}`}
                  showImage={false}
                />
              </motion.div>
            ))}
      </div>
    </div>
  );
}
