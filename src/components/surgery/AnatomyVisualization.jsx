import React from 'react';

export default function AnatomyVisualization({ surgeryKey }) {
  // In a real implementation, this would use a 3D library like Three.js
  // For now, we'll use placeholder images
  const visualizations = {
    piles: {
      normal: '/surgery/piles/anatomy-normal.jpg',
      affected: '/surgery/piles/anatomy-affected.jpg',
      description: 'Visualization of hemorrhoids in the anal canal'
    },
    hernia: {
      normal: '/surgery/hernia/anatomy-normal.jpg',
      affected: '/surgery/hernia/anatomy-affected.jpg',
      description: 'Visualization of intestinal protrusion through abdominal wall'
    }
  };

  const data = visualizations[surgeryKey];
  
  if (!data) return null;

  return (
    <section className="px-4 md:px-20 py-10 bg-white">
      <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">
        3D Anatomy Visualization
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-gray-50 rounded-xl p-4">
          <img 
            src={data.normal} 
            alt="Normal anatomy"
            className="w-full h-auto rounded-lg"
          />
          <p className="text-center mt-2 text-sm text-gray-600">Normal Anatomy</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-4">
          <img 
            src={data.affected} 
            alt="Affected anatomy"
            className="w-full h-auto rounded-lg"
          />
          <p className="text-center mt-2 text-sm text-gray-600">Affected Anatomy</p>
        </div>
      </div>
      <p className="text-center mt-4 text-gray-600">{data.description}</p>
    </section>
  );
}
