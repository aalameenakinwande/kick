// import React, { useRef, useState, useEffect } from 'react';
// import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
// import One from "../../Images/kt/1.webp";
// import Two from "../../Images/kt/2.webp";
// // import Three from "../../Images/kt/3.webp";
// import Four from "../../Images/kt/4.webp";
// import Five from "../../Images/kt/5.webp";
// import Six from "../../Images/kt/6.webp";
// import Seven from "../../Images/kt/7.webp";
// // import Eight from "../../Images/kt/8.webp";
// // import Nine from "../../Images/kt/9.webp";
// import Ten from "../../Images/kt/10.webp";
// import Eleven from "../../Images/kt/11.webp";
// import Twelve from "../../Images/kt/12.webp";
// import Thirteen from "../../Images/kt/13.webp";
// import Fourteen from "../../Images/kt/14.webp";
// import Fifteen from "../../Images/kt/15.webp";
// import Sixteen from "../../Images/kt/16.webp";
// import Seventeen from "../../Images/kt/17.webp";
// import Eighteen from "../../Images/kt/18.webp";
// import Nineteen from "../../Images/kt/19.webp";
// // import Twenty from "../../Images/kt/20.webp";
// import TwentyOne from "../../Images/kt/21.webp";
// import TwentyTwo from "../../Images/kt/22.webp";
// import TwentyThree from "../../Images/kt/23.webp";
// import TwentyFour from "../../Images/kt/24.webp";
// import TwentyFive from "../../Images/kt/25.webp";
// import TwentySix from "../../Images/kt/26.webp";
// import TwentySeven from "../../Images/kt/27.webp";
// import TwentyEight from "../../Images/kt/28.webp";
// import TwentyNine from "../../Images/kt/29.webp";

// const images = [
//   One, Two, Four, Five, Six, Seven, Ten,
//   Eleven, Twelve, Thirteen, Fourteen, Fifteen, Sixteen, Seventeen,
//   Eighteen, Nineteen, TwentyOne, TwentyTwo, TwentyThree,
//   TwentyFour, TwentyFive, TwentySix, TwentySeven, TwentyEight, TwentyNine,
// ];

// const KtnPlusMediaPhotos = () => {
//   const scrollContainerRef = useRef(null);
//   const [canScrollLeft, setCanScrollLeft] = useState(false);
//   const [canScrollRight, setCanScrollRight] = useState(true);

//   const updateScrollButtons = () => {
//     const container = scrollContainerRef.current;
//     if (!container) return;
//     setCanScrollLeft(container.scrollLeft > 0);
//     const maxScrollLeft = container.scrollWidth - container.clientWidth;
//     setCanScrollRight(container.scrollLeft < maxScrollLeft - 1);
//   };

//   useEffect(() => {
//     const container = scrollContainerRef.current;
//     if (!container) return;

//     updateScrollButtons();
//     container.addEventListener('scroll', updateScrollButtons);
//     window.addEventListener('resize', updateScrollButtons);

//     return () => {
//       container.removeEventListener('scroll', updateScrollButtons);
//       window.removeEventListener('resize', updateScrollButtons);
//     };
//   }, []);

//   const scrollByAmount = () => {
//     const container = scrollContainerRef.current;
//     if (!container) return 300;

//     const isDesktop = window.innerWidth >= 1024;

//     if (isDesktop) {
//       return container.offsetWidth * 0.4;
//     } else {
//       const firstCard = container.children[0];
//       if (firstCard) {
//         const cardWidth = firstCard.offsetWidth;
//         const gap = 16;
//         return cardWidth + gap;
//       }
//       return 300;
//     }
//   };

//   const scrollRight = () => {
//     if (!canScrollRight) return;
//     scrollContainerRef.current?.scrollBy({ left: scrollByAmount(), behavior: 'smooth' });
//   };

//   const scrollLeft = () => {
//     if (!canScrollLeft) return;
//     scrollContainerRef.current?.scrollBy({ left: -scrollByAmount(), behavior: 'smooth' });
//   };

//   return (
//     <section className="w-full bg-black py-8">

//       <div className="text-center mb-16 px-4">
//         <h2 className="text-2xl md:text-4xl xl:text-5xl font-bold text-white">
// Media Gallery </h2>
//         <p className="mt-4 text-sm lg:text-lg text-gray-300 max-w-xs lg:max-w-3xl mx-auto">
// Step inside and discover the creative energy behind the scenes of KTN.        </p>
//       </div>

//       <div className="overflow-x-hidden w-full">
//         <div
//           ref={scrollContainerRef}
//           className="flex space-x-4 overflow-x-hidden scroll-smooth px-4 lg:px-32 lg:pr-4"
//         >
//           {images.map((src, index) => (
//             <div
//               key={index}
//               className="flex-shrink-0 w-[80%] sm:w-[60%] md:w-[45%] lg:w-[40%] bg-black rounded-lg shadow-md overflow-hidden"
//             >
//               <img
//                 src={src}
//                 alt={`Webinar ${index + 1}`}
//                 className="w-full h-60 sm:h-72 md:h-80 lg:h-96 object-cover hover:opacity-90 transition-opacity duration-200"
//               />
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="flex justify-end max-w-7xl mx-auto mt-8 px-4 space-x-3">
//         <button
//           onClick={scrollLeft}
//           disabled={!canScrollLeft}
//           className={`p-3 rounded-full shadow-lg focus:outline-none ${
//             canScrollLeft ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-600 cursor-not-allowed text-gray-300'
//           }`}
//           aria-label="Scroll left"
//         >
//           <FaArrowLeft size={20} />
//         </button>
//         <button
//           onClick={scrollRight}
//           disabled={!canScrollRight}
//           className={`p-3 rounded-full shadow-lg focus:outline-none ${
//             canScrollRight ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-600 cursor-not-allowed text-gray-300'
//           }`}
//           aria-label="Scroll right"
//         >
//           <FaArrowRight size={20} />
//         </button>
//       </div>
//     </section>
//   );
// };

// export default KtnPlusMediaPhotos;

import One from "../../Images/kt/1.webp";
import Two from "../../Images/kt/2.webp";
// import Three from "../../Images/kt/3.webp";
import Four from "../../Images/kt/4.webp";
import Five from "../../Images/kt/5.webp";
import Six from "../../Images/kt/6.webp";
import Seven from "../../Images/kt/7.webp";
// import Eight from "../../Images/kt/8.webp";
// import Nine from "../../Images/kt/9.webp";
import Ten from "../../Images/kt/10.webp";
import Eleven from "../../Images/kt/11.webp";
import Twelve from "../../Images/kt/12.webp";
import Thirteen from "../../Images/kt/13.webp";
import Fourteen from "../../Images/kt/14.webp";
import Fifteen from "../../Images/kt/15.webp";
import Sixteen from "../../Images/kt/16.webp";
import Seventeen from "../../Images/kt/17.webp";
import Eighteen from "../../Images/kt/18.webp";
import Nineteen from "../../Images/kt/19.webp";
// import Twenty from "../../Images/kt/20.webp";
import TwentyOne from "../../Images/kt/21.webp";
import TwentyTwo from "../../Images/kt/22.webp";
import TwentyThree from "../../Images/kt/23.webp";
import TwentyFour from "../../Images/kt/24.webp";
import TwentyFive from "../../Images/kt/25.webp";
import TwentySix from "../../Images/kt/26.webp";
import TwentySeven from "../../Images/kt/27.webp";
import TwentyEight from "../../Images/kt/28.webp";
import TwentyNine from "../../Images/kt/29.webp";

const images = [
  One,
  Two,
  Four,
  Five,
  Six,
  Seven,
  Ten,
  Eleven,
  Twelve,
  Thirteen,
  Fourteen,
  Fifteen,
  Sixteen,
  Seventeen,
  Eighteen,
  Nineteen,
  TwentyOne,
  TwentyTwo,
  TwentyThree,
  TwentyFour,
  TwentyFive,
  TwentySix,
  TwentySeven,
  TwentyEight,
  TwentyNine,
];

const KtnPlusMediaPhotos = () => {
  return (
    <section className="relative w-full bg-black py-20 -mt-[80px] lg:py-32 lg:-mt-[100px]">
      {/* Gradient at the bottom */}
      <div
        className="absolute bottom-0 left-0 w-full h-40 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0) 0%, #0f0f2f 40%, #000 100%)",
        }}
      />

      <div className="text-center mb-16 px-4 relative z-10">
        <h2 className="text-2xl md:text-4xl xl:text-5xl font-bold text-white mb-2 lg:mb-5">
          KTN Scenes{" "}
        </h2>
        <p className="text-gray-300 max-w-5xl mx-auto text-sm md:text-lg xl:text-xl leading-relaxed text-center mb-10 xl:mb-16">
Behind Scenes        </p>
      </div>

      <div className="relative w-full text-white z-10">
        <div className="w-full bg-opacity-90 overflow-hidden relative">
          <div
            className="flex items-center gap-10 md:gap-20 animate-marquee"
            style={{ animationDuration: "90s" }}
          >
            {[...Array(2)].map((_, repeatIndex) =>
              images.map((icon, index) => (
                <img
                  key={`${repeatIndex}-${index}`}
                  src={icon}
                  alt={`Logo ${index + 1}`}
                  className="w-96 h-96 object-cover rounded-xl shadow-lg cursor-pointer"
                  loading="lazy"
                />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};


export default KtnPlusMediaPhotos;
