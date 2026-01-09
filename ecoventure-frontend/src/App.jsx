import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CategoryCard from './components/CategoryCard';
import ToursPage from './components/ToursPage';
import AllTours from './components/AllTours';
import About from './components/About';
import Subscriptions from './components/Subscriptions';
import tourData from './data/tours.json';

const Home = () => (
  <div className="p-8 max-w-6xl mx-auto">
    <header className="text-center py-16">
      <h2 className="text-6xl font-bold text-eco-green mb-4 font-adventure uppercase tracking-tighter">
        EcoVenture
      </h2>
      <p className="text-xl text-gray-500 max-w-2xl mx-auto">
        Sustainable adventures for the conscious traveler. Discover the beauty of the UK with zero impact.
      </p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {tourData.categories.map((cat) => (
        <CategoryCard key={cat.id} category={cat} />
      ))}
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tours" element={<AllTours />} />
            <Route path="/tours/:categoryId" element={<ToursPage />} />
            <Route path="/about" element={<About />} /> 
            <Route path="/subscriptions" element={<Subscriptions />} />
          </Routes>
        </main>
        
        <footer className="bg-white py-10 border-t border-gray-100 mt-20 text-center">
          <p className="text-gray-400 text-sm italic">© 2026 EcoVenture Tours. Built as a PWA for COMP50017.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;