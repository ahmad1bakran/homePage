import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-16 bg-[#C8A870]/10 text-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-[#0B3F3D] mb-4">
          ساهم في التوثيق
        </h2>
        <p className="text-xl text-gray-700 mb-8">
          ساعدنا في حفظ الذاكرة الوطنية عبر إضافة معلومات عن شهيد أو شخص مفقود.
        </p>
        <Link
          href="/add-info"
          className="inline-block bg-[#0B3F3D] text-[#C8A870] px-10 py-4 rounded-lg text-xl font-bold hover:bg-gray-800 transition duration-300 shadow-xl"
        >
          أضف معلومة جديدة
        </Link>
      </div>
    </section>
  );
}
