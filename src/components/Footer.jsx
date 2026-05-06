function Footer() {
    return (
        <footer className="w-full bg-[#f8f9fa] pt-16 pb-8 px-4">
            <div className="max-w-7xl mx-auto">
                
                {/* 1. THIS IS THE GRID CONTAINER */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold text-gray-900 uppercase mb-2">Information</h4>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Store Location</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Term & Conditions</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Sitemap</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Contact Us</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Refunds & Returns</a>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold text-gray-900 uppercase mb-2">About Us</h4>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Our Story</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">General Enquiries</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Contact Us</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">FAQs</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Terms & Conditions</a>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold text-gray-900 uppercase mb-2">Shop</h4>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">All Products</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Special Offers</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Brands</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Grocery</a>
                        <a href="#" className="text-sm text-gray-600 hover:text-brand-green transition-colors">Daily Needs</a>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="text-sm font-bold text-gray-900 uppercase mb-4">Newsletter</h4>
                        <p className="text-xs text-gray-500 mb-4">Register now to get updates on promotions & coupons</p>

                        <div className="flex border border-gray-300 rounded overflow-hidden mb-6">
                            <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-2 text-sm outline-none bg-white" />
                            <button className="bg-[#1a1a1a] hover:bg-brand-green text-white px-4 py-2 text-sm font-bold transition-colors cursor-pointer">Subscribe</button>
                        </div>
                        <div className="flex gap-4">
                            {/* Fixed Slashes Here */}
                            <img src="/src/assets/images/Fb.svg" alt="Facebook" className="w-4 h-4 cursor-pointer hover:opacity-75" />
                            <img src="/src/assets/images/instagram.svg" alt="Instagram" className="w-4 h-4 cursor-pointer hover:opacity-75" />
                            <img src="/src/assets/images/Youtube.svg" alt="YouTube" className="w-4 h-4 cursor-pointer hover:opacity-75" />
                            <img src="/src/assets/images/linkedin.svg" alt="LinkedIn" className="w-4 h-4 cursor-pointer hover:opacity-75" />
                        </div>
                    </div>

                </div> 
                {/* <--- GRID CONTAINER CLOSES HERE! ---> */}


                {/* 2. THIS IS THE BOTTOM BAR (Now safely outside the grid) */}
                <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[11px] text-gray-500">
                        <strong className="text-gray-900">Epic Grocery</strong> 2021. All Rights Reserved
                    </p>

                    <div className="flex items-center gap-2">
                        <span className="text-[11px] text-gray-500 mr-2">We Use Secure Payment Processing Methods</span>
                            {/* Fixed Slashes Here */}
                            <img src="/src/assets/images/pay-visa.svg" alt="Visa" className="h-4" />
                            <img src="/src/assets/images/pay-mastercard.svg" alt="Mastercard" className="h-4" />
                            <img src="/src/assets/images/pay-apple.svg" alt="Apple Pay" className="h-4" />
                            <img src="/src/assets/images/pay-amex.svg" alt="Amex" className="h-4" />
                    </div>
                </div>

            </div>
        </footer>
    )
}

export default Footer;