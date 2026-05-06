function Features()
{
    return(
        // <!-- why shop with us section -->
    <section className="w-full py-16 px-4 bg-white">
    <div className="max-w-7xl mx-auto">
        <h3 className="text-2xl font-bold text-center text-gray-900 mb-12">Why Shop With Us?</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        <div className="flex items-center gap-4">
            <img src="\src\assets\images\delivery.svg" alt="Free Delivery" className="w-10 h-10 object-contain"/>
            <div>
            <h4 className="text-sm font-bold text-gray-900 mb-1">Free Delivery</h4>
            <p className="text-xs text-gray-500">When you spend over £50!</p>
            </div>
        </div>

        <div className="flex items-center gap-4">
            <img src="\src\assets\images\info.svg" alt="Shipping Info" className="w-10 h-10 object-contain"/>
            <div>
            <h4 className="text-sm font-bold text-gray-900 mb-1">Shipping Info</h4>
            <p className="text-xs text-gray-500">Fast Service*</p>
            </div>
        </div>

        <div className="flex items-center gap-4">
            <img src="\src\assets\images\loyalty.svg" alt="Loyalty Scheme" className="w-10 h-10 object-contain"/>
            <div>
            <h4 className="text-sm font-bold text-gray-900 mb-1">Loyalty Scheme</h4>
            <p className="text-xs text-gray-500">Earn Points With an Account</p>
            </div>
        </div>

        <div className="flex items-center gap-4">
            <img src="\src\assets\images\contact.svg" alt="Contact Us" className="w-10 h-10 object-contain"/>
            <div>
            <h4 className="text-sm font-bold text-gray-900 mb-1">Contact Us</h4>
            <p className="text-xs text-gray-500">Here to Help</p>
            </div>
        </div>

        </div>
    </div>
    </section>
    )
};

export default Features;