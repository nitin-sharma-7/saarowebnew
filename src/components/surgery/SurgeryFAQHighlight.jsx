import { useMemo } from "react";
import Image from "next/image";
import { faqData } from "@/components/data/faqData";

export default function SurgeryFAQHighlight({ surgeryKey, image, heading }) {
  const items = useMemo(() => faqData[surgeryKey] || [], [surgeryKey]);
  const first = items[0] || {};

  return (
    <section className="px-4 md:px-20 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left list */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
          <ul className="space-y-2">
            {items.map((it, idx) => (
              <li key={idx}>
                <button
                  type="button"
                  className="w-full text-left text-sm md:text-base px-3 py-2 rounded-lg bg-[#efe6ff] hover:bg-[#e7dcff] text-[#5d3fa8] font-medium transition-colors"
                >
                  {it.question}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Right card */}
        <div className="lg:col-span-2 bg-[#f6efff] rounded-2xl p-4 md:p-6 border border-[#eadfff] shadow-sm">
          {image && (
            <div className="mb-4">
              <Image src={image} alt={heading || first.question || "FAQ"} width={1200} height={640} className="w-full h-auto rounded-xl" />
            </div>
          )}
          <h3 className="text-xl md:text-2xl font-bold text-[#6f4fb0] mb-2">
            {heading || first.question}
          </h3>
          <p className="text-gray-700 leading-relaxed md:text-base">
            {first.answer || ""}
          </p>
        </div>
      </div>
    </section>
  );
}
