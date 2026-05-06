function HeroSection() {
    return(
        <section className="w-full bg-surface-banner py-16 px-4 relative overflow-hidden">
        <div id="hero-content-wrapper" className="max-w-7xl mx-auto flex justify-between items-center relative z-10 transition-opacity duration-300">
        
        <div className="max-w-xl">
            <h6 id="hero-discount" className="text-brand-green uppercase mb-4 font-medium">
                Save Upto 30%
            </h6>
            <h1 id="hero-title" className="text-5xl md:text-6xl font-bold text-gray-900 leading-[1.1] mb-6">
                Amazing <br/> Grocery deals
            </h1>
            <p id="hero-desc" className="mb-8 text-gray-600 max-w-md">
                10% certified-organic mix of fruit and veggies. Perfect for weekly cooking and snacking!
            </p>
            <button className="bg-brand-green hover:bg-green-700 text-white px-8 py-3 rounded-md font-medium transition-colors cursor-pointer">
                Shop Now
            </button>
        </div>

        <div className="hidden md:block h-100 lg:right-0 absolute right-0 bottom-0">
            <span className="block w-full h-full right-0">
                <img id="hero-image" src="\src\assets\images\ewrwr 1.svg" className="w-full h-full object-contain"/>
            </span>
        </div>
    </div>

    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-6 z-20">
        
        <button id="hero-prev" className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 bg-white text-gray-400 hover:border-brand-green hover:text-brand-green transition-colors cursor-pointer shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
        </button>

        <div className="flex gap-2">
            <div data-index="0" className="hero-dot w-3 h-3 rounded-full bg-brand-green cursor-pointer transition-colors"></div>
            <div data-index="1" className="hero-dot w-3 h-3 rounded-full border border-gray-400 bg-white cursor-pointer transition-colors"></div>
            <div data-index="2" className="hero-dot w-3 h-3 rounded-full border border-gray-400 bg-white cursor-pointer transition-colors"></div>
        </div>

        <button id="hero-next" className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 bg-white text-gray-400 hover:border-brand-green hover:text-brand-green transition-colors cursor-pointer shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
    </div>
    </section>
    )
};

export default HeroSection;
