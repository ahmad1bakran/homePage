import Link from "next/link";

export default function ArchiveSection() {
  return (
    <section className="py-16 bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-[#0B3F3D] mb-10 text-right border-b-2 border-[#C8A870] pb-3">
        أرشيف الذاكرة
      </h2>
      <div className="grid md:grid-cols-2 gap-8 text-center">
        <div className="p-6 bg-[#0B3F3D] rounded-lg shadow-xl hover:shadow-2xl transition duration-500">
          <h3 className="text-3xl font-bold text-[#C8A870] mb-3">
            شهداء الثمانينات
          </h3>
          <p className="text-[#F7F7F0]/80 mb-4">
            توثيق للمرحلة التاريخية بين الأعوام 1980 - 1982.
          </p>
          <Link
            href="/archive/eighties"
            className="inline-block bg-[#C8A870] text-[#0B3F3D] px-6 py-2 rounded-full font-bold hover:bg-amber-400 transition duration-300"
          >
            استعراض التوثيق
          </Link>
        </div>
        <div className="p-6 bg-[#0B3F3D] rounded-lg shadow-xl hover:shadow-2xl transition duration-500">
          <h3 className="text-3xl font-bold text-[#C8A870] mb-3">
            شهداء ثورة الكرامة
          </h3>
          <p className="text-[#F7F7F0]/80 mb-4">
            توثيق لكافة ضحايا الثورة السورية منذ عام 2011.
          </p>
          <Link
            href="/archive/karama"
            className="inline-block bg-[#C8A870] text-[#0B3F3D] px-6 py-2 rounded-full font-bold hover:bg-amber-400 transition duration-300"
          >
            استعراض التوثيق
          </Link>
        </div>
      </div>
    </section>
  );
}
