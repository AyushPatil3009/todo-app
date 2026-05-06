import { Link, NavLink } from 'react-router-dom';
import { useState, useContext} from 'react';
import { CartContext } from '../App';
import CartSidebar from './CartSidebar'; // Import the new component

function Header() {
    // 1. Declare the State (Memory)
    const [isOpen, setIsOpen] = useState(false);
    // Local state to open/close the slide-out cart
    const [isCartOpen, setIsCartOpen] = useState(false);
    const navLinkStyles = ({ isActive }) => `hover:text-brand-green ${isActive ? 'text-brand-yellow' : 'text-white-700'}`;
    // Grab the count from our upgraded Context
    const { cartCount } = useContext(CartContext);
    return(
       <header className="w-full bg-white font-sans sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 py-5 flex justify-between items-center ">               
                {/* 1. Logo & Delivery */}
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <img src="/src/assets/images/Group 938.png" alt="Epic Grocery Logo" className="w-8 h-8"/>
                        <span className="text-xl font-bold text-gray-900">
                            <img src="/src/assets/images/logo.png" alt="Epic Grocery Text"/>
                        </span>
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-gray-500">
                        <img src="/src/assets/images/delivery.svg" alt="Delivery" className="w-5 h-5"/>
                        <span className="text-sm">Free Delivery All Over UK*</span>
                    </div>
                </div>
                {/* 2. Search Bar */}
                <div className="flex-1 max-w-2xl mx-8">
                    <div className="flex items-center bg-surface-search rounded-md px-4 py-3">
                        <input 
                            type="text" 
                            placeholder="What are you looking for ?" 
                            className="w-full bg-transparent outline-none text-sm text-gray-600 placeholder-gray-400"
                        />
                        <button className="cursor-pointer">
                            <img src="/src/assets/images/search.svg" alt="Search" className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
                {/* 3. Cart & Login */}
                <div className="flex items-center gap-6">                   
                    {/* ADD onClick to open the Sidebar! */}
                    <div onClick={() => setIsCartOpen(true)} className="flex items-center gap-2 cursor-pointer hover:text-brand-green transition-colors">
                        <span className="text-sm font-medium">My Cart({cartCount})</span>
                        <img src="/src/assets/images/group 879.svg" alt="Cart" className="w-6 h-6"/>
                    </div>
                    <div className="flex items-center gap-2 cursor-pointer hover:text-brand-green transition-colors">
                        <img src="/src/assets/images/group 755.svg" alt="Login" className="w-5 h-5"/>
                        <span className="text-sm font-medium">Login</span>
                    </div>
                </div>

            </div>
            {/* Navigation Bar below */}
            <nav className="w-full bg-nav-dark text-white">
                <div className="max-w-7xl mx-auto flex justify-between items-center h-14 text-sm px-4">
                
                    {/* ---> THE INTERACTIVE DROPDOWN <--- */}
                    <div className="relative flex items-center bg-black/20 px-4 py-2 rounded w-48">
                        
                        <select 
                            className="appearance-none bg-transparent w-full text-white text-sm font-medium cursor-pointer outline-none pr-6 z-10 focus:ring-0"
                            onFocus={() => setIsOpen(true)} 
                            onBlur={() => setIsOpen(false)}
                            onChange={(e) => {
                                // Forces the dropdown to lose focus when an option is clicked, 
                                // which triggers onBlur and closes the menu!
                                e.target.blur(); 
                            }}
                        >
                            <option value="all" className="text-gray-900">All Categories</option>
                            <option value="fruits" className="text-gray-900">Fresh Fruits</option>
                            <option value="veg" className="text-gray-900">Vegetables</option>
                        </select>
                
                        {/* 3. React conditional rendering for the arrows */}
                        <span className="absolute right-4 pointer-events-none z-0 text-white">
                            {isOpen ? (
                                <i className="fa fa-angle-up"></i>
                            ) : (
                                <i className="fa fa-angle-down"></i>
                            )}
                        </span>

                    </div>       
                    <nav className="hidden md:flex items-center gap-8">
                        <NavLink to="/" className={navLinkStyles}>Home</NavLink>
                        <NavLink to="/search" className={navLinkStyles}>Search</NavLink>
                        <NavLink to="/listing" className={navLinkStyles}>Listing</NavLink>
                    </nav>
                    <div className="flex items-center gap-2">
                        <span className="text-gray-300">Delivery to</span>
                        <div className="flex items-center gap-1 font-medium">
                            <img src="/src/assets/images/union.svg" alt="Location" className="w-4 h-4"/>
                            <span>Berkshire, RG42 3DH</span>
                        </div>
                    </div>
                </div>
            </nav>
            {/* Render the Sidebar component at the bottom of the Header */}
            <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </header>
    )
};

export default Header;