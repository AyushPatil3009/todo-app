import { useParams } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../App';
import { topSellingData } from '../data/products'; 
import { Toaster,toast } from 'react-hot-toast';

const ProductDetails = () => {
    // 1. Grab the dynamic ID directly from the URL!
    const { id } = useParams(); 
    // Grab the cart function
    const { addToCart } = useContext(CartContext);
    // 2. Search our database array for the item with the matching ID
    const product = topSellingData.find((item) => item.id.toString() === id);
    // 3. Conditional Rendering: What if the user types a bad URL?
    if (!product) {
        return <div className="text-center py-20 text-2xl font-bold">Product not found!</div>;
    }
    // 4. Render the found product!
    return (
        <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row gap-12">
            {/* Left Side: Big Image */}
            <div className="w-full md:w-1/2 bg-gray-50 rounded-xl p-8 flex items-center justify-center">
                <img src="/src/assets/images/image 23.svg" alt={product.name} className="w-64 h-64 object-contain" />
            </div>
            {/* Right Side: Details */}
            <div className="w-full md:w-1/2 flex flex-col justify-center">
                <span className="text-brand-green font-bold uppercase tracking-wider text-sm mb-2">{product.brand}</span>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
                <p className="text-gray-500 mb-6">This is a placeholder description. In a real application, this would be fetched from the database along with the name and price.</p>
                
                <div className="text-3xl font-bold text-gray-900 mb-8">{product.price}</div>
                
                <button 
                    onClick={() => addToCart(product)}
                    className="bg-brand-green hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg w-full md:w-auto transition-colors"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductDetails;