const renderProducts = (dataArray, containerId) => {
            const container = document.getElementById(containerId);
            
            const cardsHTML = dataArray.map(product => {
            
            // Logic for the circular badge (only render if it exists)
            const badgeHTML = product.badge 
                ? `<div class="absolute top-4 right-4 ${product.badgeColor} text-white text-[10px] font-bold w-10 h-10 flex items-center justify-center rounded-full z-10 leading-tight text-center">${product.badge}</div>` 
                : '';

            // Logic for the button style
            const buttonClass = product.isAdded 
                ? 'bg-brand-green text-white border-brand-green' 
                : 'bg-white text-gray-900 border-gray-300 hover:border-brand-green hover:text-brand-green';

            // HTML Template for a single card
            return `
                <article data-product-link="product.html" class="js-product-card bg-white border border-gray-200 rounded-lg p-4 relative group hover:shadow-lg transition-shadow flex flex-col h-full cursor-pointer">
                ${badgeHTML}
                
                <div class="h-40 w-full bg-gray-50 mb-4 flex items-center justify-center rounded">
                    <span class="text-4xl text-gray-300">📦</span>
                </div>

                <div class="flex justify-between items-start mb-1">
                    <span class="text-xs text-gray-400">${product.brand}</span>
                    <button class="text-gray-400 hover:text-red-500 transition-colors">♡</button>
                </div>
                
                <h4 class="text-sm font-medium text-gray-800 leading-snug mb-3 line-clamp-2 h-10">
                    ${product.name}
                </h4>

                <div class="mt-auto">
                    <div class="flex justify-between items-center mb-4">
                    <span class="text-sm text-gray-400 hidden lg:inline">Price</span>
                    <span class="text-lg font-bold text-gray-900">${product.price}</span>
                    </div>
                    
                    <button class="w-full py-2 rounded-md border text-sm font-bold transition-colors ${buttonClass}">
                    Add to cart
                    </button>
                </div>
                </article>
            `;
            }).join('');

            container.innerHTML = cardsHTML;
        };

document.addEventListener('click', (event) => {
    const card = event.target.closest('.js-product-card');
    if (!card) return;

    // Do not navigate when interacting with controls inside the card.
    if (event.target.closest('button, a, input, select, textarea, label')) return;

    const targetPage = card.getAttribute('data-product-link');
    if (targetPage) {
        window.location.href = targetPage;
    }
});



document.addEventListener('DOMContentLoaded', () => {
  
  const heroWrapper = document.getElementById('hero-content-wrapper');
  
  // Safety check: Only run this if the hero section is on the current page
  if (heroWrapper) {
    
    // 1. The Data (Just update your image paths and text here!)
    const slides = [
      {
        discount: "Save Upto 30%",
        title: "Amazing <br> Grocery deals",
        desc: "10% certified-organic mix of fruit and veggies. Perfect for weekly cooking and snacking!",
        img: "\\src\\assets\\images\\ewrwr 1.svg"
      },
      {
        discount: "Weekend Special",
        title: "Fresh Farm <br> Dairy Products",
        desc: "Start your morning right with our premium selection of organic milk and cheeses.",
        img: "\\src\\assets\\images\\ewrwr 1.svg" // Update this path
      },
      {
        discount: "New Arrivals",
        title: "Healthy <br> Nuts & Snacks",
        desc: "Boost your energy with our hand-picked dry fruits, perfect for an active lifestyle.",
        img: "\\src\\assets\\images\\ewrwr 1.svg"  // Update this path
      }
    ];

    let currentIndex = 0;
    let autoSlideInterval;

    // Grab elements
    const discountEl = document.getElementById('hero-discount');
    const titleEl = document.getElementById('hero-title');
    const descEl = document.getElementById('hero-desc');
    const imgEl = document.getElementById('hero-image');
    const dots = document.querySelectorAll('.hero-dot');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');

    // 2. The core function to change the slide with a fade effect
    const renderSlide = (index) => {
      // Fade out
      heroWrapper.style.opacity = '0';
      
      // Wait for the fade out to finish (300ms matches Tailwind duration-300)
      setTimeout(() => {
        // Change Data
        discountEl.innerHTML = slides[index].discount;
        titleEl.innerHTML = slides[index].title;
        descEl.innerHTML = slides[index].desc;
        imgEl.src = slides[index].img;

        // Fade back in
        heroWrapper.style.opacity = '1';

        // Update Dots UI
        dots.forEach((dot, idx) => {
          if (idx === index) {
            dot.className = "hero-dot w-3 h-3 rounded-full bg-brand-green cursor-pointer transition-colors";
          } else {
            dot.className = "hero-dot w-3 h-3 rounded-full border border-gray-400 bg-white cursor-pointer transition-colors";
          }
        });
      }, 300); 
    };

    // 3. Navigation Logic
    const goToNext = () => {
      currentIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;
      renderSlide(currentIndex);
      resetAutoSlide(); // Reset timer if user clicks
    };

    const goToPrev = () => {
      currentIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
      renderSlide(currentIndex);
      resetAutoSlide(); // Reset timer if user clicks
    };

    // 4. Auto-Play Timer (Changes every 5 seconds)
    const startAutoSlide = () => {
      autoSlideInterval = setInterval(goToNext, 5000);
    };

    const resetAutoSlide = () => {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    };

    // 5. Event Listeners
    nextBtn.addEventListener('click', goToNext);
    prevBtn.addEventListener('click', goToPrev);

    dots.forEach(dot => {
      dot.addEventListener('click', (e) => {
        currentIndex = parseInt(e.target.getAttribute('data-index'));
        renderSlide(currentIndex);
        resetAutoSlide();
      });
    });

    // Start the auto-player on page load
    startAutoSlide();
  }
});

const initCardSlider = ({ data, trackId, viewportId, prevBtnId, nextBtnId }) => {
  const track = document.getElementById(trackId);
  const viewport = document.getElementById(viewportId);
  const prevBtn = document.getElementById(prevBtnId);
  const nextBtn = document.getElementById(nextBtnId);

  if (!track || !viewport || !prevBtn || !nextBtn || !Array.isArray(data)) return;

  renderProducts(data, trackId);

  track.classList.remove('grid', 'grid-cols-2', 'md:grid-cols-3', 'lg:grid-cols-5');
  track.classList.add('flex', 'transition-transform', 'duration-500', 'ease-in-out', 'will-change-transform');
  track.style.gap = '24px';

  let currentIndex = 0;

  const getVisibleCards = () => {
    if (window.innerWidth >= 1024) return 5;
    if (window.innerWidth >= 768) return 3;
    return 2;
  };

  const getMaxIndex = () => Math.max(0, data.length - getVisibleCards());

  const updateButtonState = () => {
    const maxIndex = getMaxIndex();
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
    prevBtn.classList.toggle('opacity-40', prevBtn.disabled);
    nextBtn.classList.toggle('opacity-40', nextBtn.disabled);
  };

  const updateLayout = () => {
    const visibleCards = getVisibleCards();
    const cardWidth = (viewport.clientWidth - (visibleCards - 1) * 24) / visibleCards;

    [...track.children].forEach((card) => {
      card.style.flex = `0 0 ${cardWidth}px`;
      card.style.maxWidth = `${cardWidth}px`;
    });

    currentIndex = Math.min(currentIndex, getMaxIndex());
    track.style.transform = `translateX(-${currentIndex * (cardWidth + 24)}px)`;
    updateButtonState();
  };

  nextBtn.addEventListener('click', () => {
    const maxIndex = getMaxIndex();
    if (currentIndex < maxIndex) {
      currentIndex += 1;
      updateLayout();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      updateLayout();
    }
  });

  window.addEventListener('resize', updateLayout);
  updateLayout();
};



document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Grab the main image and all thumbnail buttons
  const mainImage = document.getElementById('main-product-image');
  const thumbnails = document.querySelectorAll('.thumbnail-btn');

  // 2. Only run if we are actually on the product page
  if (mainImage && thumbnails.length > 0) {
    
    // Loop through each thumbnail
    thumbnails.forEach(thumb => {
      thumb.addEventListener('click', function() {
        
        // STEP A: Change the Main Image
        // Find the <img> tag inside the button we just clicked, and get its src
        const newImageSrc = this.querySelector('img').src;
        
        // Add a quick fade effect (optional, but looks premium!)
        mainImage.style.opacity = '0.5';
        setTimeout(() => {
          mainImage.src = newImageSrc;
          mainImage.style.opacity = '1';
        }, 150);

        // STEP B: Move the Green Border
        // First, remove the active green border from ALL thumbnails
        thumbnails.forEach(t => {
          t.classList.remove('border-2', 'border-brand-green');
          t.classList.add('border', 'border-gray-200');
        });

        // Then, add the active green border ONLY to the one we just clicked
        this.classList.remove('border', 'border-gray-200');
        this.classList.add('border-2', 'border-brand-green');
        
      });
    });
  }
});
/**
 * REUSABLE CAROUSEL LOGIC
 * You can call this on any page for any product slider!
 */
// const initProductCarousel = (config) => {
//     const track = document.getElementById(config.trackId);
//     const prevBtn = document.getElementById(config.prevId);
//     const nextBtn = document.getElementById(config.nextId);

//     // Safety check: if these elements aren't on the page, stop here.
//     if (!track || !prevBtn || !nextBtn) return;

//     // 1. Render the products into the track using your existing function!
//     renderProducts(config.data, config.trackId);

//     // 2. Slider State
//     let currentIndex = 0;

//     // Calculate how many items are in the array vs how many we can see
//     const totalItems = config.data.length;

//     const getVisibleItems = () => {
//         if (window.innerWidth >= 1024) return 5;
//         if (window.innerWidth >= 768) return 3;
//         return 2;
//     };

//     const getMaxIndex = () => Math.max(0, totalItems - getVisibleItems());
    
//     // 3. The Move Function
//     const moveSlider = () => {
//         // Find out exactly how wide one card is right now (including the gap)
//         const card = track.children[0];
//         if (!card) return; // safety check
        
//         // Include the gap (24px = gap-6) in the width calculation
//         const cardWidth = card.getBoundingClientRect().width + 24; 
        
//         // Keep index in valid range (important on resize)
//         currentIndex = Math.min(currentIndex, getMaxIndex());

//         // Push the track to the left
//         track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
//     };

//     // 4. Click Listeners
//     nextBtn.addEventListener('click', () => {
//         // Don't scroll past the end of the list
//         const maxIndex = getMaxIndex();

//         if (currentIndex < maxIndex) {
//             currentIndex++;
//             moveSlider();
//         }
//     });

//     prevBtn.addEventListener('click', () => {
//         if (currentIndex > 0) {
//             currentIndex--;
//             moveSlider();
//         }
//     });

//     // Optional: Recalculate if the user turns their phone sideways
//     window.addEventListener('resize', moveSlider);
// };