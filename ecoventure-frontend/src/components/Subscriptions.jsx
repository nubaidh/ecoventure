import { useState } from 'react';

const Subscriptions = () => {
  const [formData, setFormData] = useState({ customer_name: '', email: '', tour_id: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Subscribing...');

    try {
      const response = await fetch('http://localhost:5001/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('✅ Successfully subscribed to EcoVenture!');
        setFormData({ customer_name: '', email: '', tour_id: '' });
      } else {
        const errorData = await response.json();
        setStatus(`❌ Error: ${errorData.error}`);
      }
    } catch (err) {
      setStatus('❌ Server connection failed.');
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto min-h-screen">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">
        {/* Left Side: Info */}
        <div className="bg-eco-green p-10 text-white md:w-1/3">
          <h2 className="text-3xl font-bold mb-4 font-adventure">Join the Tribe</h2>
          <p className="text-sm opacity-90 leading-relaxed">
            Subscribe to receive weekly updates on eco-friendly travel tips and priority access to limited tour slots.
          </p>
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-2 text-xs"><span>🌱</span> Carbon Neutral</div>
            <div className="flex items-center gap-2 text-xs"><span>📦</span> Zero-Waste Kits</div>
          </div>
        </div>

        {/* Right Side: Form */}
        <form onSubmit={handleSubmit} className="p-10 flex-1 space-y-6">
          <h3 className="text-2xl font-bold text-gray-800">Subscription Form</h3>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Full Name</label>
            <input 
              type="text" required
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-eco-green"
              value={formData.customer_name}
              onChange={(e) => setFormData({...formData, customer_name: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Email Address</label>
            <input 
              type="email" required
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-eco-green"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Preferred Tour ID (Reference)</label>
            <input 
              type="number" required
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-eco-green"
              value={formData.tour_id}
              onChange={(e) => setFormData({...formData, tour_id: e.target.value})}
              placeholder="e.g., 1"
            />
          </div>

          <button className="w-full bg-eco-green text-white py-4 rounded-xl font-bold hover:bg-green-800 transition-all shadow-lg shadow-green-100 uppercase tracking-widest">
            Subscribe Now
          </button>

          {status && <p className={`text-center font-bold text-sm ${status.includes('✅') ? 'text-green-600' : 'text-red-500'}`}>{status}</p>}
        </form>
      </div>
    </div>
  );
};

export default Subscriptions;