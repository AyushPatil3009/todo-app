function Section5()
{
    return(
        //  <!-- Featured Products -->
    <section className="w-full py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
            
            <div className="text-center mb-10 relative">
            <h3 className="text-3xl font-bold text-gray-900">Featured Products</h3>
            <p className="text-gray-500 text-sm mt-2">Available at best prices</p>
            
            <div className="hidden md:flex gap-4 absolute right-0 top-2">
                <button id="featured-prev" className="text-gray-400 hover:text-gray-900 text-2xl">←</button>
                <button id="featured-next" className="text-brand-green text-2xl">→</button>
            </div>
            </div>

            <div id="featured-viewport" className="overflow-hidden">
                <div id="featured-grid" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"></div>
            </div>

        </div>
    </section>

    )
}

export default Section5;