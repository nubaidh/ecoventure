import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  return (
    <div className="bg-white border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300">
      <h3 className="text-2xl font-bold text-eco-green mb-3">{category.name}</h3>
      <p className="text-gray-600 mb-6 leading-relaxed">{category.description}</p>
      <Link 
        to={`/tours/${category.id}`} 
        className="inline-block bg-eco-green text-white px-6 py-2 rounded-xl font-bold hover:bg-green-800 transition-colors"
      >
        Explore {category.name}
      </Link>
    </div>
  );
};

export default CategoryCard;