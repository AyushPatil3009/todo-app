import PageContainer from '../components/PageContainer';
import ProductSlider from '../components/ProductSlider';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import OfferBanners from '../components/OfferBanners';
import { useState, useEffect } from 'react';
//only for the top selling slider, we will fetch data from our fake API
import { fetchTopSelling } from '../data/products'; // 1. Import our fake API

export const featuredData = [
  {id:1 ,brand: "Maggi", name: "Pillsbury Atta (Export Pack)", price: "$2.59", badge: null, badgeColor: "" },
  {id:2 ,brand: "Veggies", name: "Nestle Nestomalt 400G", price: "$4.49", badge: null, badgeColor: "" },
  {id:3 ,brand: "Haldiram's", name: "BTM Jack Mackerel", price: "$2.35", badge: null, badgeColor: "" },
  {id:4 ,brand: "Veenas", name: "Taj Mogo Chips 1kg", price: "$2.48", badge: null, badgeColor: "" },
  {id:5 ,brand: "Veggies", name: "Fresh Mix Veg Pack", price: "$4.10", badge: "New", badgeColor: "bg-brand-yellow" }
];
export const dealsData = [
  {id:1, brand: "Neem", name: "Jeerawan powder", price: "$3.89", badge: null, badgeColor: "" },
  {id:2, brand: "Maggi", name: "Pillsbury ", price: "$2.59", badge: null, badgeColor: "" },
  {id:3, brand: "Veggies", name: "Nestle Nestomalt 400G", price: "$4.49", badge: null, badgeColor: "" },
  {id:4, brand: "Haldiram's", name: "BTM Jack ", price: "$2.35", badge: null, badgeColor: "" },
  {id:5, brand: "Veenas", name: "Taj Mogo Chips / Frozen Cassava", price: "$2.48", badge: null, badgeColor: "" }
];
const HomePage = ({addToCart}) => {
  // 2. State for our Data (Starts empty!),
  const [topSelling, setTopSelling] = useState([]);
  // 3. State for Loading (Starts as true because we are fetching immediately)
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
      // 1. Ask the fake API for the data
      fetchTopSelling().then((data) => {
          // 2. When the data arrives, save it to our state
          setTopSelling(data);
          // 3. Tell React we are done loading
          setIsLoading(false);
      });
      
  }, []);
  return (
    <>
    <HeroSection/>
    <OfferBanners/>
    <PageContainer>
        {/* CONDITIONAL RENDERING */}
        {isLoading ? (
            <div className="w-full py-20 flex flex-col items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-green mb-4"></div>
                <h3 className="text-xl text-gray-500 font-medium">Fetching fresh products...</h3>
            </div>
        ) : (
            // IF FALSE: Show the actual slider with the fetched data
            <>
            <ProductSlider 
                title="Top selling items" 
                subtitle="Available at best prices" 
                productsData={topSelling} 
            />
            <ProductSlider title="Featured Products" subtitle="Available at best prices" productsData={featuredData} />
            <ProductSlider title="Deals Of The Weeks" subtitle="Recently added to our store" productsData={dealsData} />
            </>
        )}        
    </PageContainer>
    </>
  );
};

export default HomePage;