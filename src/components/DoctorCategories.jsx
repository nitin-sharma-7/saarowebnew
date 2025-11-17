import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

// Map category label to image filename in /public/topDoctorCategory/
const categoryImageMap = {
  Ophthalmologist: "Ophthalmologist.png",
  Dermatologist: "Dermatologist.png",
  Cardiologist: "Cardiologist.png",
  Psychiatrist: "Psychiatrist.png",
  ENT: "ENT.png",
  Neurologist: "Neurologist.png",
  Urologist: "Urologist.png",
  Physiotherapist: "Physiotherapist.png",
  // Note: file is misspelled as Acupunsturist.png in public folder
  Acupuncturist: "Acupunsturist.png",
  Psychologist: "Psychologist.png",
  Speech: "Speech.png",
  Audiologist: "Audiologist.png",
  "Dietician/Nutritionist": "Nutritionist.png",
  // Fallbacks for any unmatched labels
  Default: "Ophthalmologist.png",
};

const doctorCategories = [
  { label: "Ophthalmologist" },
  { label: "Dermatologist" },
  { label: "Cardiologist" },
  { label: "Psychiatrist" },
  { label: "ENT Surgeon" },
  { label: "Neurologist" },
  { label: "Urologist" },
  { label: "Physiotherapist" },
  { label: "Acupuncturist" },
  { label: "Psychologist" },
  { label: "Speech" },
  { label: "Audiologist" },
  { label: "Dietician/Nutritionist" },
  { label: "Anal Fissure" },
];

const DoctorCategories = () => {
  const [selected, setSelected] = useState("Ophthalmologist");
  const firstRowRef = useRef(null);
  const secondRowRef = useRef(null);
  const [isFirstRowPaused, setIsFirstRowPaused] = useState(false);
  const [isSecondRowPaused, setIsSecondRowPaused] = useState(false);
  const router = useRouter();

  // Split categories into two rows and duplicate for infinite scroll
  const firstRow = [...doctorCategories.slice(0, 7), ...doctorCategories.slice(0, 7)];
  const secondRow = [...doctorCategories.slice(7, 14), ...doctorCategories.slice(7, 14)];

  useEffect(() => {
    const firstRowElement = firstRowRef.current;
    const secondRowElement = secondRowRef.current;
    
    if (!firstRowElement || !secondRowElement) return;

    let firstRowAnimation;
    let secondRowAnimation;
    
    const startAnimations = () => {
      // First row scrolls left to right
      firstRowAnimation = firstRowElement.animate(
        [
          { transform: 'translateX(0px)' },
          { transform: 'translateX(-50%)' }
        ],
        {
          duration: 20000,
          iterations: Infinity,
          easing: 'linear'
        }
      );

      // Second row scrolls right to left (reverse direction)
      secondRowAnimation = secondRowElement.animate(
        [
          { transform: 'translateX(-50%)' },
          { transform: 'translateX(0px)' }
        ],
        {
          duration: 20000,
          iterations: Infinity,
          easing: 'linear'
        }
      );
    };

    startAnimations();

    return () => {
      if (firstRowAnimation) firstRowAnimation.cancel();
      if (secondRowAnimation) secondRowAnimation.cancel();
    };
  }, []);

  const handleFirstRowMouseEnter = () => {
    setIsFirstRowPaused(true);
    if (firstRowRef.current) {
      const animations = firstRowRef.current.getAnimations();
      animations.forEach(anim => anim.pause());
    }
  };

  const handleFirstRowMouseLeave = () => {
    setIsFirstRowPaused(false);
    if (firstRowRef.current) {
      const animations = firstRowRef.current.getAnimations();
      animations.forEach(anim => anim.play());
    }
  };

  const handleSecondRowMouseEnter = () => {
    setIsSecondRowPaused(true);
    if (secondRowRef.current) {
      const animations = secondRowRef.current.getAnimations();
      animations.forEach(anim => anim.pause());
    }
  };

  const handleSecondRowMouseLeave = () => {
    setIsSecondRowPaused(false);
    if (secondRowRef.current) {
      const animations = secondRowRef.current.getAnimations();
      animations.forEach(anim => anim.play());
    }
  };

  const renderCategoryCard = (item, index, rowIndex) => {
    const isSelected = item.label === selected;
    const uniqueKey = `${rowIndex}-${index}`;

    const imgName = categoryImageMap[item.label] || categoryImageMap.Default;
    return (
      <div
        key={uniqueKey}
        onClick={() => {
          setSelected(item.label);
          // Redirect to specialties page
          window.location.href = `/specialties/${item.label.toLowerCase().replace(/\s+/g, '-')}`;
        }}
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        aria-label={`Select ${item.label}`}
        onKeyDown={(e) => { 
          if (e.key === 'Enter' || e.key === ' ') { 
            e.preventDefault(); 
            setSelected(item.label);
            // Redirect to specialties page
            window.location.href = `/specialties/${item.label.toLowerCase().replace(/\s+/g, '-')}`;
          }
        }}
        className={`min-w-[140px] w-[140px] h-[120px] cursor-pointer transition-all duration-300 rounded-2xl flex flex-col items-center justify-center focus:outline-none focus:ring-2 focus:ring-purple-300 mx-2 flex-shrink-0 shadow-md border border-gray-200 hover:border-purple-200 relative z-20
          ${isSelected ? "bg-purple-50 ring-1 ring-[#8F6CB4]" : "bg-white hover:shadow-lg"}`}
      >
        <div className="mb-3 h-10 flex items-center justify-center">
          <Image src={`/topDoctorCategory/${imgName}`} alt={item.label} width={40} height={40} className="object-contain" />
        </div>
        <p className={`text-sm font-medium text-center px-2 leading-tight ${isSelected ? "text-[#5E3E86]" : "text-gray-800"} h-[36px]`}> 
          {item.label}
        </p>
      </div>
    );
  };

  return (
    <section className="py-12 bg-white text-center">
      <h2 className="text-[32px] md:text-[48px] font-semibold text-black mb-2">
        Consult top doctors for <br />
        <span className="text-[32px] md:text-[48px] font-normal">
          any
        </span>{" "}
        <span className="text-[32px] md:text-[48px] text-[#8F6CB4] font-semibold italic">
          health concern
        </span>
      </h2>

      <div className="mt-12 max-w-full">
        {/* First Row - Scrolls Left to Right */}
        <div className="relative overflow-hidden mb-6" onMouseEnter={handleFirstRowMouseEnter} onMouseLeave={handleFirstRowMouseLeave}>
          <div className="pointer-events-none absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white to-transparent z-10" />
          
          <div 
            ref={firstRowRef}
            className="flex px-4 py-2" 
            style={{ width: 'fit-content' }}
          >
            {firstRow.map((item, index) => renderCategoryCard(item, index, 0))}
          </div>
        </div>

        {/* Second Row - Scrolls Right to Left */}
        <div className="relative overflow-hidden" onMouseEnter={handleSecondRowMouseEnter} onMouseLeave={handleSecondRowMouseLeave}>
          <div className="pointer-events-none absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white to-transparent z-10" />
          
          <div 
            ref={secondRowRef}
            className="flex px-4 py-2" 
            style={{ width: 'fit-content' }}
          >
            {secondRow.map((item, index) => renderCategoryCard(item, index, 1))}
          </div>
        </div>
      </div>

      <button onClick={() => router.push('/doctors')} className="mt-12 h-[56px] w-[320px] px-8 py-3 text-lg font-medium  text-purple-500 border border-purple-500 rounded-full hover:bg-purple-50 transition focus:outline-none focus:ring-2 focus:ring-purple-400">
        View More
      </button>
    </section>
  );
};

export default DoctorCategories;
