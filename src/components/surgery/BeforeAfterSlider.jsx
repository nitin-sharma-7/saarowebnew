import React, { useRef, useState } from 'react';
import Image from 'next/image';

export default function BeforeAfterSlider({ beforeImage, afterImage, altText = '' }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="relative w-full h-64 md:h-96 overflow-hidden rounded-xl shadow-lg select-none touch-none">
      {/* Before Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image 
          src={beforeImage} 
          alt={`Before ${altText}`}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      
      {/* After Image */}
      <div 
        className="absolute inset-0 h-full bg-gray-100"
        style={{ width: `${sliderPosition}%` }}
      >
        <Image 
          src={afterImage} 
          alt={`After ${altText}`}
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      
      {/* Slider Control */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10 shadow-lg"
        style={{ left: `${sliderPosition}%` }}
        role="slider"
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuenow={Math.round(sliderPosition)}
        aria-label="Comparison slider"
        tabIndex={0}
        onMouseDown={(e) => {
          e.preventDefault();
          const handleMouseMove = (me) => {
            const rect = containerRef.current?.getBoundingClientRect();
            if (!rect) return;
            const x = Math.max(0, Math.min(me.clientX - rect.left, rect.width));
            const percent = Math.max(5, Math.min(95, (x / rect.width) * 100));
            setSliderPosition(percent);
          };
          const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
          };
          document.addEventListener('mousemove', handleMouseMove);
          document.addEventListener('mouseup', handleMouseUp);
        }}
        onTouchStart={(e) => {
          const handleTouchMove = (te) => {
            const touch = te.touches[0] || te.changedTouches[0];
            const rect = containerRef.current?.getBoundingClientRect();
            if (!rect || !touch) return;
            const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
            const percent = Math.max(5, Math.min(95, (x / rect.width) * 100));
            setSliderPosition(percent);
          };
          const handleTouchEnd = () => {
            document.removeEventListener('touchmove', handleTouchMove);
            document.removeEventListener('touchend', handleTouchEnd);
            document.removeEventListener('touchcancel', handleTouchEnd);
          };
          document.addEventListener('touchmove', handleTouchMove, { passive: true });
          document.addEventListener('touchend', handleTouchEnd);
          document.addEventListener('touchcancel', handleTouchEnd);
        }}
        onKeyDown={(ke) => {
          if (ke.key !== 'ArrowLeft' && ke.key !== 'ArrowRight') return;
          ke.preventDefault();
          const delta = ke.key === 'ArrowLeft' ? -5 : 5;
          const next = Math.max(5, Math.min(95, Math.round(sliderPosition + delta)));
          setSliderPosition(next);
        }}
      >
        <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8L22 12L18 16" />
            <path d="M6 8L2 12L6 16" />
          </svg>
        </div>
      </div>
      
      {/* Labels */}
      <div className="absolute bottom-4 left-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
        Before
      </div>
      <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
        After
      </div>
    </div>
  );
}
