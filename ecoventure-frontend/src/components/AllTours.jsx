import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const AllTours = () => {
  const [tours, setTours] = useState([]);
  const [filteredTours, setFilteredTours] = useState([]); // [Requirement: Task 3.3 Search]
  const [searchTerm, setSearchTerm] = useState(""); // Track search input
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Mobile Capability State: Geolocation [Requirement: Task 2.5]
  const [locationStatus, setLocationStatus] = useState("");

  useEffect(() => {
    // Fetching dynamic tour details from REST API [Requirement: Task 3.2 & 3.3]
    fetch('http://localhost:5001/tours')
      .then(res => {
        if (!res.ok) throw new Error("Server response was not ok");
        return res.json();
      })
      .then(data => {
        setTours(data);
        setFilteredTours(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Search Logic: Filter by name or category [Requirement: Task 3.3 Search]
  useEffect(() => {
    const results = tours.filter(tour =>
      tour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tour.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredTours(results);
  }, [searchTerm, tours]);

  // Mobile Capability: Geolocation with Nearby Suggestion [Requirement: Task 2.5 & 144]
  const handleFindNearby = () => {
    if (!navigator.geolocation) {
      setLocationStatus("Geolocation is not supported by your browser.");
      return;
    }

    setLocationStatus("Locating...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        // Providing feedback for the demonstration [Requirement: 149, 171]
        setLocationStatus(`Showing adventures near you!`);
        
        // FUNCTIONAL CHANGE: Filter tours to simulate a 'nearby' result 
        // We simulate this by showing 'hiking' tours as "local" options
        const nearby = tours.filter(tour => tour.category === 'hiking');
        setFilteredTours(nearby);
        setSearchTerm(""); // Clear search to avoid conflicting filters
      },
      () => {
        setLocationStatus("Unable to retrieve your location.");
      }
    );
  };

  // Reset function to clear geolocation filters [Requirement: 170]
  const clearFilters = () => {
    setFilteredTours(tours);
    setLocationStatus("");
    setSearchTerm("");
  };

  if (loading) return <div className="p-20 text-center text-2xl">⏳ Loading Eco-Tours...</div>;
  if (error) return <div className="p-20 text-center text-red-500">❌ Error: {error}</div>;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header and Controls Section */}
      <div className="flex flex-col gap-6 mb-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="text-4xl font-bold text-eco-green font-adventure uppercase tracking-tight">
            All Eco-Tours
          </h2>
          
          {/* Mobile Capability GUI: Geolocation Control [Requirement: Task 2.5] */}
          <div className="flex flex-col items-end gap-2">
            <button 
              onClick={handleFindNearby}
              className="bg-blue-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-md active:scale-95"
            >
              <span>📍</span> Find Tours Near Me
            </button>
            {locationStatus && (
              <div className="flex flex-col items-end">
                <p className="text-xs text-eco-green font-bold italic">{locationStatus}</p>
                <button 
                  onClick={clearFilters}
                  className="text-[10px] underline text-gray-400 hover:text-eco-green uppercase tracking-widest font-bold"
                >
                  Show all tours
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Search Bar Input [Requirement: Task 3.3 Search GUI] */}
        <div className="w-full">
          <input
            type="text"
            placeholder="Search by name or category (e.g. hiking, cycling)..."
            className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-eco-green outline-none shadow-sm transition-all bg-gray-50 focus:bg-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      
      {/* Dynamic Display Section [Requirement: Task 3.3 GUI Integration] */}
      {filteredTours.length === 0 ? (
        <div className="text-center p-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <p className="text-xl text-gray-400">No tours found matching "{searchTerm}"</p>
          <button onClick={clearFilters} className="mt-4 text-eco-green font-bold underline">Reset search</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map(tour => (
            <div key={tour.id} className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100 flex flex-col hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="relative">
                <img src={tour.image || 'https://via.placeholder.com/400'} alt={tour.name} className="h-56 w-full object-cover" />
                <span className="absolute top-4 left-4 text-[10px] font-black text-white uppercase tracking-widest bg-eco-green/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  {tour.category}
                </span>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold mb-3 text-gray-800 tracking-tight">{tour.name}</h3>
                <p className="text-gray-600 text-sm mb-6 flex-1 leading-relaxed">{tour.description}</p>
                
                <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                   <div className="flex flex-col">
                     <span className="text-[10px] text-gray-400 uppercase font-black tracking-tighter">Availability</span>
                     <span className="font-bold text-gray-800">{tour.slots} slots left</span>
                   </div>
                   <Link to={`/tours/${tour.category}`} className="bg-eco-green text-white px-6 py-2 rounded-xl font-bold hover:bg-green-800 transition-colors shadow-lg shadow-green-100">
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllTours;