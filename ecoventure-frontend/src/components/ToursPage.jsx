import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const ToursPage = () => {
  const { categoryId } = useParams();
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5001/tours')
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (tour) => tour.category.toLowerCase() === categoryId.toLowerCase()
        );
        setTours(filtered);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching from API:", err);
        setLoading(false);
      });
  }, [categoryId]);

  return (
    <div className="p-8 max-w-6xl mx-auto min-h-screen">
      <Link to="/" className="text-eco-green font-bold mb-8 inline-block hover:translate-x-1 transition-transform group">
        <span className="group-hover:mr-2 transition-all">←</span> Back to Categories
      </Link>
      
      <h2 className="text-5xl font-bold text-eco-green mb-10 font-adventure capitalize tracking-tighter">
        {categoryId} Adventures
      </h2>

      {loading ? (
        <div className="text-center py-20">
          <p className="text-xl animate-pulse text-gray-400 font-bold uppercase tracking-widest">Loading Adventures...</p>
        </div>
      ) : tours.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {tours.map((tour) => (
            <div key={tour.id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col">
              <img 
                src={tour.image || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b'} 
                alt={tour.name} 
                className="w-full h-64 object-cover" 
              />
              <div className="p-8 grow flex flex-col"> {/* FIXED: Changed flex-grow to grow */}
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{tour.name}</h3>
                <p className="text-gray-600 mb-6 grow">{/* FIXED: Changed flex-grow to grow */}
                  {tour.description}
                </p>
                
                <div className="bg-green-50 p-4 rounded-2xl mb-6 border border-green-100">
                  <span className="text-[10px] font-black text-green-700 uppercase tracking-widest">Database Record</span>
                  <p className="text-lg font-bold text-eco-green">
                    🔥 Only {tour.slots} spots remaining!
                  </p>
                </div>

                <Link 
                  to="/subscriptions"
                  className="w-full bg-eco-green text-white py-4 rounded-xl font-bold text-center hover:bg-green-800 transition-colors shadow-lg shadow-green-100 uppercase text-xs tracking-widest"
                >
                  Book This Tour
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gray-100 p-20 rounded-3xl text-center">
          <p className="text-gray-500 font-bold italic">No {categoryId} tours available in the database right now.</p>
        </div>
      )}
    </div>
  );
};

export default ToursPage;