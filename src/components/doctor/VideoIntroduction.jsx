import React from 'react';

export default function VideoIntroduction({ videoUrl, thumbnail, name, specialty }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
      <div className="relative pt-[56.25%] bg-black">
        <video 
          src={videoUrl}
          poster={thumbnail}
          controls
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg">Meet Dr. {name}</h3>
        <p className="text-sm text-gray-600">{specialty}</p>
      </div>
    </div>
  );
}
