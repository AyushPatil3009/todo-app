function OfferBanners()
{
    return(
    // <!-- Summer Offer 20% Off -->
    <section className="w-full py-10 px-4 bg-white">

    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="relative rounded-md p-8 sm:p-12 h-64 flex flex-col justify-center overflow-hidden">
            <img src="\src\assets\images\Rectangle 111.svg" alt="Fruits Background" className="absolute inset-0 w-full h-full object-cover z-0"/>

            <div className="relative z-10 w-[70%] sm:w-[60%]">
                <p className="text-brand-green text-sm font-medium mb-2">Summer Offer 20% Off</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Fresh Fruits Big Sale</h3>
                <button className="bg-brand-green hover:bg-green-700 text-white px-6 py-2 rounded font-medium cursor-pointer">Shop Now</button>
            </div>
        </div>
        <div className="relative rounded-md p-8 sm:p-12 h-64 flex flex-col justify-center overflow-hidden">
      
            <img src="\src\assets\images\Rectangle 161.svg" alt="Vegetables Background" className="absolute inset-0 w-full h-full object-cover z-0"/>
            <div className="relative z-10 w-[70%] sm:w-[60%]">
                <p className="text-brand-green text-sm font-medium mb-2">Fresh Farm Products 40% Off</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Vegetable Big Sale</h3>
                <button className="bg-brand-green hover:bg-green-700 text-white px-6 py-2 rounded font-medium cursor-pointer">Shop Now</button>
            </div>
        </div>
    </div>
    </section>

    )
}

export default OfferBanners;