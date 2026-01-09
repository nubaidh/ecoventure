import React from 'react';

const About = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="bg-eco-green text-white py-20 px-8 text-center">
        <h1 className="text-5xl font-bold font-adventure mb-4 uppercase tracking-tight">
          Our Green Mission
        </h1>
        <p className="text-xl max-w-2xl mx-auto opacity-90 leading-relaxed">
          At EcoVenture, we believe that exploring the world shouldn't cost the Earth. 
          We are committed to carbon-neutral travel and sustainable local partnerships.
        </p>
      </div>

      {/* Eco-Practices Section */}
      <div className="max-w-6xl mx-auto py-16 px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="text-center p-6 border border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
          <div className="text-4xl mb-4 text-eco-green">🚲</div>
          <h3 className="text-2xl font-bold mb-3">Human Powered</h3>
          <p className="text-gray-600 text-sm">
            90% of our tours are hiking or cycling-based, significantly reducing the carbon 
            footprint per traveler compared to traditional bus tours.
          </p>
        </div>

        <div className="text-center p-6 border border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
          <div className="text-4xl mb-4 text-eco-green">♻️</div>
          <h3 className="text-2xl font-bold mb-3">Zero Waste</h3>
          <p className="text-gray-600 text-sm">
            We enforce a strict "Leave No Trace" policy. All our tour packages use digital 
            itineraries to eliminate paper waste completely.
          </p>
        </div>

        <div className="text-center p-6 border border-gray-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
          <div className="text-4xl mb-4 text-eco-green">🤝</div>
          <h3 className="text-2xl font-bold mb-3">Local Sourcing</h3>
          <p className="text-gray-600 text-sm">
            We partner exclusively with local UK guides and organic food providers to ensure 
            your adventure supports the local economy.
          </p>
        </div>
      </div>

      {/* Detailed Content Section */}
      <div className="bg-gray-50 py-16 px-8">
        <div className="max-w-4xl mx-auto bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">Our Sustainability Pledge</h2>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              EcoVenture Tours was founded in 2024 with a clear purpose: to bridge the gap between 
              high-adrenaline adventure and environmental responsibility. We meticulously vet our 
              suppliers based on their energy use and plastic reduction strategies.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Partnerships with organic farms for all tour catering.</li>
              <li>Contributions to UK rewilding projects for every booking made.</li>
              <li>Strict plastic-free guidelines for all participants and staff.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;