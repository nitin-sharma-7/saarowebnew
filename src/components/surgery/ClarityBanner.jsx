import Image from "next/image";

export default function ClarityBanner({ phone, illustrationSrc }) {
  return (
    <section className="px-4 md:px-20 py-6">
      <div className="flex items-center justify-between gap-4 bg-[#efe6ff] border border-[#d9c9ff] rounded-2xl px-4 md:px-8 py-5 shadow-sm">
        <div className="flex items-center gap-3">
          {illustrationSrc ? (
            <Image src={illustrationSrc} alt="Caller" width={64} height={64} className="w-14 h-14 object-contain" />
          ) : (
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-md bg-white flex items-center justify-center">
              <span className="text-2xl">📞</span>
            </div>
          )}
          <div className="text-sm md:text-base font-semibold text-gray-900">
            Need more clarity before taking the next step?
          </div>
        </div>
        <a
          href={`tel:${phone}`}
          className="shrink-0 inline-block bg-[#8F6CB4] hover:bg-[#7e5ea1] text-white text-sm md:text-base font-semibold px-5 md:px-7 py-2.5 rounded-full shadow"
        >
          Call us: {phone}
        </a>
      </div>
    </section>
  );
}
