import Image from "next/image";

export default function SurgeryOverview({ surgery }) {
  if (!surgery) return null;

  const {
    key,
    conditionTitle,
    descriptionPoints = [],
    infoImage,
    normalImage,
    conditionImage,
    normalLabel = "NORMAL",
    conditionLabel = "CONDITION",
    details = {},
  } = surgery;

  return (
    <section className="px-4 md:px-20 py-8">
      <div className="bg-[#f6efff] rounded-2xl p-6 md:p-8">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          What are {conditionTitle || surgery.title.split(" ")[0]}?
        </h2>

        {/* Description paragraphs */}
        <div className="space-y-4 text-gray-700 leading-relaxed mb-6">
          {descriptionPoints.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Optional info/banner image */}
        {infoImage && (
          <div className="bg-white rounded-2xl p-3 md:p-4 mb-6">
            <Image
              src={infoImage}
              alt={`${conditionTitle || key} information`}
              width={1600}
              height={900}
              className="w-full h-auto rounded-xl"
              priority={false}
            />
          </div>
        )}

        {/* Images compare card and details are hidden for 'piles' */}
        {key !== 'piles' && (
          <>
            <div className="bg-white rounded-2xl p-4 md:p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="flex flex-col items-center">
                  {normalImage && (
                    <Image
                      src={normalImage}
                      alt={`${conditionTitle || key} normal`}
                      width={480}
                      height={480}
                      className="rounded-full w-full h-auto max-w-[420px]"
                    />
                  )}
                  <div className="mt-3 text-lg md:text-xl font-extrabold tracking-wide">
                    {normalLabel}
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  {conditionImage && (
                    <Image
                      src={conditionImage}
                      alt={`${conditionTitle || key} condition`}
                      width={480}
                      height={480}
                      className="rounded-full w-full h-auto max-w-[420px]"
                    />
                  )}
                  <div className="mt-3 text-lg md:text-xl font-extrabold tracking-wide">
                    {conditionLabel}
                  </div>
                </div>
              </div>
            </div>

            {/* Details footer */}
            <div className="bg-white rounded-xl p-4 md:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <DetailItem label="Disease name" value={details.diseaseName} />
                <DetailItem label="Surgery name" value={details.surgeryName} highlight />
                <DetailItem label="Duration" value={details.duration} />
                <DetailItem label="Treated by" value={details.treatedBy} highlight />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function DetailItem({ label, value, highlight = false }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs text-[#7b62a8]">{label}</span>
      <span className={highlight ? "text-[#6f4fb0] font-semibold" : "font-medium"}>
        {value || "-"}
      </span>
    </div>
  );
}
