import { Toaster, toast } from 'react-hot-toast';
// 1. Accept the addToCart function!

import { useContext } from 'react';
import { CartContext } from '../App';
import { Link } from 'react-router-dom';

const ProductCard = ({ product}) => {
  const { addToCart } =useContext(CartContext);
  return (
    <div className="w-full h-80 bg-white border border-gray-100 rounded-lg p-4 flex flex-col relative hover:shadow-md transition-all group">
        {/* 2. Wrap the image and text in a Link pointing to /product/p1 */}
            <Link to={`/product/${product.id}`} className="flex-1 flex flex-col">
                <div className="h-32 w-full bg-gray-50 flex items-center justify-center rounded-md mb-4 mt-2">
                    <img src="/src/assets/images/image 23.svg" alt={product.name} className="max-h-full object-contain"/>
                </div>
                <span className="text-xs text-gray-500 font-medium mb-1 truncate">{product.brand}</span>
                <h4 className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 min-h-[40px]">
                    {product.name}
                </h4>
            </Link>
        <div className="flex justify-between items-center mt-auto">
            <span className="text-brand-green font-bold text-lg">{product.price}</span>
            <button onClick={()=>{addToCart(product); toast.success('Item added to cart!');}} className="bg-gray-100 group-hover:bg-brand-green group-hover:text-white text-gray-900 w-8 h-8 rounded-full flex items-center justify-center transition-colors font-bold pb-1 cursor-pointer">
                +
            </button>
        </div>  
    </div>
  );
};

export default ProductCard;