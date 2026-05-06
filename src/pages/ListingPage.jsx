import { useState } from 'react';
import ProductCard from '../components/ProductCard'; 

// STEP 1: THE DATA
const listingProductsData = [
    { id: 1, brand: "Veggies", name: "Sweet Orange Pack", price: 2.99, category: "Citrus Fruits", inStock: true, isNew: true, onSale: true },
    { id: 2, brand: "Farm Fresh", name: "Watermelon Slice Box", price: 5.49, category: "Melons", inStock: true, isNew: false, onSale: false },
    { id: 3, brand: "Nature", name: "Red Apple Family Pack", numericPrice: 4.99, category: "Apples", inStock: true, isNew: true, onSale: false },
    { id: 4, brand: "Veggies", name: "Mandarin Citrus Mini", numericPrice: 3.99, category: "Citrus Fruits", inStock: false, isNew: false, onSale: true },
    { id: 5, brand: "Farm Fresh", name: "Muskmelon Fresh Cut", numericPrice: 3.49, category: "Melons", inStock: true, isNew: false, onSale: false },
    { id: 6, brand: "Nature", name: "Green Apple Premium", numericPrice: 6.89, category: "Apples", inStock: true, isNew: false, onSale: true },
    { id: 7, brand: "Veggies", name: "Lime Citrus Basket", numericPrice: 2.79, category: "Citrus Fruits", inStock: true, isNew: false, onSale: false },
    { id: 8, brand: "Farm Fresh", name: "Honeydew Melon", numericPrice: 7.99, category: "Melons", inStock: false, isNew: true, onSale: false },
    { id: 9, brand: "Nature", name: "Royal Gala Apple", numericPrice: 4.19, category: "Apples", inStock: true, isNew: false, onSale: true },
    { id: 10, brand: "Veggies", name: "Grapefruit Citrus Box", numericPrice: 8.49, category: "Citrus Fruits", inStock: true, isNew: true, onSale: false }
];

const ListingPage = () => {
    // STEP 2: THE STATE (React's Memory)    
    // 1. Sort By Dropdown (Starts empty)
    const [sortOption, setSortOption] = useState('');
    // 2. In Stock Checkbox (Starts unchecked)
    const [inStockOnly, setInStockOnly] = useState(false);
    // 3. Category Checkboxes (Starts as an empty array, meaning "show all")
    const [selectedCategories, setSelectedCategories] = useState([]);
    // 4. Price Range Slider (Starts at 65, matching your HTML)
    const [maxPrice, setMaxPrice] = useState(65);
    // STEP 3: DERIVED STATE (The Magic Filter)
    // We do NOT need a useState for filteredProducts! 
    // React recalculates this instantly every time a user clicks a checkbox.
    let filteredProducts = listingProductsData.filter((product) => {
        // 1. Check Stock (If checkbox is false, matchStock is true for everything)
        const matchStock = !inStockOnly || product.inStock;
        
        // 2. Check Category (If no categories selected, show everything)
        const matchCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        
        // 3. Check Price (Is the product price lower than the slider value?)
        const matchPrice = product.numericPrice <= maxPrice;

        // Keep the product only if it passes ALL three tests!
        return matchStock && matchCategory && matchPrice;
    });
    // 4. Apply Sorting (Runs AFTER filtering)
    if (sortOption === 'new') {
        filteredProducts = filteredProducts.filter(p => p.isNew);
    } else if (sortOption === 'sale') {
        filteredProducts = filteredProducts.filter(p => p.onSale);
    } else if (sortOption === 'price-asc') {
        // We use [...] to create a copy of the array before sorting it
        filteredProducts = [...filteredProducts].sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortOption === 'price-desc') {
        filteredProducts = [...filteredProducts].sort((a, b) => b.numericPrice - a.numericPrice);
    }
    // HELPER FUNCTION: Category Toggler
    // If a user checks a box, we add it to the array. If they uncheck it, we remove it.
    const handleCategoryChange = (category) => {
        if (selectedCategories.includes(category)) {
            // Uncheck: Keep everything EXCEPT this category
            setSelectedCategories(selectedCategories.filter(c => c !== category));
        } else {
            // Check: Add this category to the existing array
            setSelectedCategories([...selectedCategories, category]);
        }
    };
    return (
        <section className="w-full pb-16 px-4 bg-white mt-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">               
                {/* LEFT SIDEBAR (Filters) */}
                <aside className="flex flex-col gap-6">
                    <div className="border border-gray-200 rounded-md p-6">
                        <div className="flex justify-between items-end mb-6">
                            <h3 className="text-base font-bold text-gray-900">Filters</h3>
                            <button 
                                onClick={() => {
                                    setSortOption('');
                                    setInStockOnly(false);
                                    setSelectedCategories([]);
                                    setMaxPrice(131);
                                }} 
                                className="text-xs text-gray-500 hover:text-gray-900 underline"
                            >
                                Clear All
                            </button>
                        </div>
                        {/* 1. Availability Filter */}
                        <div className="mb-6">
                            <h4 className="text-sm font-bold text-gray-900 mb-4">Availability</h4>
                            <label className="flex justify-between items-center cursor-pointer group">
                                <span className="text-sm text-gray-600 group-hover:text-brand-green">InStock Products</span>
                                <input 
                                    type="checkbox" 
                                    className="w-4 h-4 rounded border-gray-300 text-brand-green accent-brand-green"
                                    // Wire up the state!
                                    checked={inStockOnly}
                                    onChange={(e) => setInStockOnly(e.target.checked)}
                                />
                            </label>
                        </div>
                        {/* 2. Categories Filter */}
                        <div className="mb-6">
                            <h4 className="text-sm font-bold text-gray-900 mb-4">Categories</h4>
                            <div className="flex flex-col gap-4">
                                {["Citrus Fruits", "Melons", "Apples"].map((category) => (
                                    <label key={category} className="flex justify-between items-center cursor-pointer group">
                                        <span className="text-sm text-gray-600 group-hover:text-brand-green">{category}</span>
                                        <input 
                                            type="checkbox" 
                                            className="w-4 h-4 rounded border-gray-300 accent-brand-green"
                                            // Is this category currently in our array?
                                            checked={selectedCategories.includes(category)}
                                            // Run our helper function!
                                            onChange={() => handleCategoryChange(category)}
                                        />
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* 3. Price Filter */}
                        <div>
                            <h4 className="text-sm font-bold text-gray-900 mb-4">Price</h4>
                            <input
                                type="range" 
                                min="0" max="131" 
                                className="w-full cursor-pointer accent-brand-green mb-4"
                                // Wire up the slider!
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))}
                            />
                            <div className="flex justify-between text-xs text-gray-600">
                                <span>$0</span>
                                {/* Instantly show the slider value */}
                                <span className="font-bold">${maxPrice}</span>
                            </div>
                        </div>

                    </div>
                </aside>
                {/* ================= RIGHT MAIN (Products & Sort) ================= */}
                <main className="lg:col-span-3 flex flex-col gap-6">
                    <div className="flex justify-between items-center">
                        {/* Instantly show the array length */}
                        <span className="text-sm text-gray-600">Showing {filteredProducts.length} of {listingProductsData.length} results</span>
                        
                        {/* 4. Sort By Dropdown */}
                        <div className="flex items-center gap-2 cursor-pointer">
                            <select 
                                className="bg-transparent text-sm text-gray-700 font-medium cursor-pointer outline-none pr-6 border border-gray-200 rounded p-2"
                                // Wire up the dropdown!
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value)}
                            >
                                <option value="" disabled>Sort By</option>
                                <option value="new">New In</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="price-desc">Price: High to Low</option>
                                <option value="sale">Sale</option>
                            </select>
                        </div>
                    </div>
                    <img src="/src/assets/images/freshfruits.svg" alt="Fresh Fruits Banner" className="w-full h-auto object-cover rounded-md" />
                    {/* ================= THE GRID ================= */}
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 pt-4">
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                // Draw our ready-made ProductCard for every item that passed the filter!
                                <ProductCard key={product.id} product={product} />
                            ))
                        ) : (
                            // Conditional rendering if filters are too strict!
                            <div className="col-span-full py-12 text-center text-gray-500 font-bold text-xl">
                                No products match your current filters.
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </section>
    );
};

export default ListingPage;
