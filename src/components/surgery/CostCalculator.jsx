import React, { useState } from 'react';

export default function CostCalculator({ surgeryKey }) {
  const [city, setCity] = useState('jaipur');
  const [hospitalTier, setHospitalTier] = useState('premium');
  const [insurance, setInsurance] = useState(false);
  
  // Sample pricing data - would typically come from an API
  const pricingData = {
    piles: {
      jaipur: { basic: 25000, standard: 35000, premium: 45000 },
      mumbai: { basic: 35000, standard: 45000, premium: 55000 }
    },
    hernia: {
      jaipur: { basic: 40000, standard: 55000, premium: 70000 },
      mumbai: { basic: 50000, standard: 65000, premium: 80000 }
    }
  };

  const basePrice = pricingData[surgeryKey]?.[city]?.[hospitalTier] || 0;
  const discount = insurance ? 0.2 : 0;
  const finalPrice = basePrice * (1 - discount);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <h3 className="text-xl font-semibold mb-4 text-[#8F6CB4]">Cost Estimator</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
          <select 
            className="w-full p-2 border border-gray-300 rounded-md"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          >
            <option value="jaipur">Jaipur</option>
            <option value="mumbai">Mumbai</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hospital Tier</label>
          <select 
            className="w-full p-2 border border-gray-300 rounded-md"
            value={hospitalTier}
            onChange={(e) => setHospitalTier(e.target.value)}
          >
            <option value="basic">Basic</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
          </select>
        </div>

        <div className="flex items-center">
          <input 
            type="checkbox" 
            id="insurance"
            className="h-4 w-4 text-[#8F6CB4] focus:ring-[#8F6CB4] border-gray-300 rounded"
            checked={insurance}
            onChange={(e) => setInsurance(e.target.checked)}
          />
          <label htmlFor="insurance" className="ml-2 block text-sm text-gray-700">
            I have health insurance
          </label>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="font-medium">Estimated Cost:</span>
            <span className="text-xl font-bold text-[#8F6CB4]">
              ₹{finalPrice.toLocaleString('en-IN')}
            </span>
          </div>
          {insurance && (
            <div className="text-sm text-green-600 mt-1">
              (20% discount applied for insurance)
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
