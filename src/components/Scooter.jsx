import React, { useState } from 'react';

//Here is the logic we will use:
//When the user hovers or clicks, we set isAnimating to true.
//React automatically adds the scooter-animate class to the image.
//We use a built-in React event called onAnimationEnd to set isAnimating back to false when the ride is over, so it's ready to go again!
function Scooter()
{
    //Create our React State to track if the scooter is moving
    const [isAnimating, setIsAnimating] = useState(false);

    //The function to trigger the animation
    const triggerScooter = () => {
        // Only trigger if it isn't already moving
        if (!isAnimating) {
        setIsAnimating(true);
        }
    };
    return(
        // <!-- scooter boy section  -->
        <>
        <div className="w-full relative h-6 bg-[#1a1a1a] flex items-center justify-center mt-12">
            <div className="w-full border-t border-dashed border-gray-500 mx-4"></div>
            
            <img src="/src/assets/images/scooter.svg" alt="Delivery Scooter" className={`absolute left-4 bottom-0 h-20 z-10 hidden sm:block cursor-pointer transition-all ${isAnimating ? 'scooter-animate' : ''}`}
            
            // 5. Replace inline onclick/onmouseover with React event listeners
            onMouseEnter={triggerScooter}
            onClick={triggerScooter}
            
            // 6. Magic React event! This tells the state to reset when the CSS animation finishes
            onAnimationEnd={() => setIsAnimating(false)} 
            />
        </div>
        </>
    )
}

export default Scooter;