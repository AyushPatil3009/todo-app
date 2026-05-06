import ProductCard from './ProductCard';
// 1. Accept the function from HomePage as a prop here
const ProductSlider = ({ title, subtitle, productsData, addToCart }) => {
  return (
    <section className="w-full py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">           
            <div className="text-center mb-10 relative">
                <h3 className="text-3xl font-bold text-gray-900">{title}</h3>
                <p className="text-gray-500 text-sm mt-2">{subtitle}</p>                
                {title !== "Filtered Products" && 
                <div className="hidden md:flex gap-4 absolute right-0 top-2" if={title == "Filtered Products" ? "hidden" : ""}>
                    <button className="text-gray-400 hover:text-gray-900 text-2xl">←</button>
                    <button className="text-brand-green text-2xl">→</button>
                </div>}
            </div>
            {/* ---> THE FIX IS HERE <--- */}
            {/* We brought back your responsive grid.2 on mobile, 3 on tablet, 5 on desktop! */}
            {/* Pass it down one last time to the actual Card! */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">              
                {productsData.map((item, index) => (
                    <ProductCard key={index} product={item} addToCart={addToCart} />
                ))}
            </div>
        </div>
    </section>
  );
};

export default ProductSlider;