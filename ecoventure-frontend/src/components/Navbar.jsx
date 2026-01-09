import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-eco-green text-white p-4 shadow-xl sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Logo / Home Link - Uses custom font 'adventure' */}
        <Link to="/" className="text-2xl font-bold font-adventure tracking-tighter hover:scale-105 transition-transform">
          🌿 EcoVenture Tours
        </Link>
        
        {/* Navigation Links - All 4 Required Pages */}
        <div className="flex space-x-4 md:space-x-8 font-bold text-xs uppercase tracking-widest">
          <Link to="/" className="hover:text-green-300 transition-colors border-b-2 border-transparent hover:border-green-300 pb-1">
            Home
          </Link>
          <Link to="/tours" className="hover:text-green-300 transition-colors border-b-2 border-transparent hover:border-green-300 pb-1">
            All Tours
          </Link>
          <Link to="/subscriptions" className="hover:text-green-300 transition-colors border-b-2 border-transparent hover:border-green-300 pb-1">
            Subscriptions
          </Link>
          <Link to="/about" className="hover:text-green-300 transition-colors border-b-2 border-transparent hover:border-green-300 pb-1">
            About
          </Link>
        </div>

        <div className="hidden lg:block">
          <Link 
            to="/subscriptions" 
            className="bg-white text-eco-green px-6 py-2 rounded-full font-black text-[10px] hover:bg-green-100 transition-all"
          >
            JOIN TRIBE
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;