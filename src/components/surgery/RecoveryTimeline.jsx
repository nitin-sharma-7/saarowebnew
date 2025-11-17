import React from 'react';

export default function RecoveryTimeline({ stages }) {
  return (
    <section className="px-4 md:px-20 py-10 bg-white">
      <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">
        Recovery Timeline
      </h2>
      
      <div className="relative max-w-4xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-[#8F6CB4] md:left-1/2 md:-ml-0.5"></div>
        
        {stages.map((stage, index) => (
          <div 
            key={index} 
            className={`relative mb-8 ${index % 2 === 0 ? 'md:mr-auto md:pr-8 md:pl-0 md:text-right' : 'md:ml-auto md:pl-8 md:pr-0'}`}
            style={{ maxWidth: 'calc(50% - 2rem)' }}
          >
            <div className="flex items-center md:block">
              {index % 2 === 0 ? (
                <>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#8F6CB4] flex items-center justify-center text-white font-bold mr-4 md:mr-0 md:absolute md:-right-4 md:top-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{stage.title}</h3>
                    <p className="text-gray-600">{stage.description}</p>
                    <p className="text-sm text-[#8F6CB4] mt-1">{stage.duration}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex-1 md:text-left">
                    <h3 className="font-semibold text-lg">{stage.title}</h3>
                    <p className="text-gray-600">{stage.description}</p>
                    <p className="text-sm text-[#8F6CB4] mt-1">{stage.duration}</p>
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#8F6CB4] flex items-center justify-center text-white font-bold ml-4 md:ml-0 md:absolute md:-left-4 md:top-0">
                    {index + 1}
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
