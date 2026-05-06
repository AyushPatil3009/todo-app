import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import addToCart from '../App'; 
import { dealsData } from './HomePage'; // Import the product data from Homepage.jsx
import ProductSlider from '../components/ProductSlider';
import PageContainer from '../components/PageContainer';

const masterSearchData = dealsData;
const SearchPage = ({addToCart}) => {
  // 1. The React Memory for what the user is typing
  const [query, setQuery] = useState("");
  // 2. DERIVED STATE: This runs instantly every time the user types a letter!
  // It filters the master array based on the query.
  const filteredProducts = masterSearchData.filter((product) => 
      product.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <PageContainer>        
        <input 
            type="text"
            placeholder="Search products..."
            className="border p-2 w-full mb-8"
            value={query} 
            onChange={(e) => setQuery(e.target.value)} // Updates state on keystroke
        />
        {/* 2. Render the Filtered Results */}
            {filteredProducts.length > 0 ? (
                // If we found products, map over the filtered list and draw cards
                    <ProductSlider addToCart={addToCart} title="Filtered Products" subtitle="" productsData={filteredProducts} />
            ) : (
                <h3 className="text-gray-500">No products found for "{query}"</h3>
            )}
    </PageContainer>
  );
};

export default SearchPage;