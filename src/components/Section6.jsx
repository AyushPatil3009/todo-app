function Section6()
{
    return(
        //  <!-- 3 cards section -->
    <section className="w-full py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-[#e9efff] rounded-lg p-8 flex flex-col items-center text-center hover:shadow-md transition-shadow cursor-pointer">
            <img src="\src\assets\images\cake.svg" alt="Daily Staples" className="h-32 object-contain mb-6"/>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Your Daily Staples</h4>
            <p className="text-sm text-gray-600 mb-6">Authentic Masalas for the Authentic Taste</p>
            <button className="bg-white border border-gray-300 hover:border-gray-800 text-gray-900 px-8 py-2 rounded text-sm font-bold transition-colors">Shop Now</button>
            </div>

            <div className="bg-[#e3f4e1] rounded-lg p-8 flex flex-col items-center text-center hover:shadow-md transition-shadow cursor-pointer">
            <img src="\src\assets\images\sweet.svg" alt="Desserts & Sweets" className="h-32 object-contain mb-6"/>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Desserts & Sweets</h4>
            <p className="text-sm text-gray-600 mb-6">Authentic Masalas for the Authentic Taste</p>
            <button className="bg-white border border-gray-300 hover:border-gray-800 text-gray-900 px-8 py-2 rounded text-sm font-bold transition-colors">Shop Now</button>
            </div>

            <div className="bg-[#fef2dc] rounded-lg p-8 flex flex-col items-center text-center hover:shadow-md transition-shadow cursor-pointer">
            <img src="\src\assets\images\grocery.svg" alt="Dairy Products" className="h-32 object-contain mb-6"/>
            <h4 className="text-xl font-bold text-gray-900 mb-2">Dairy Products</h4>
            <p className="text-sm text-gray-600 mb-6">Authentic Masalas for the Authentic Taste</p>
            <button className="bg-white border border-gray-300 hover:border-gray-800 text-gray-900 px-8 py-2 rounded text-sm font-bold transition-colors">Shop Now</button>
            </div>

        </div>
    </section>
    )
}

export default Section6;