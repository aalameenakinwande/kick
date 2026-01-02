// import React from "react";
// import { Gem } from "lucide-react"; // diamond-shaped icon

// const messages = [
//   "Open Season coming soon",
//   "Ask about KTN Originals",
//   "Your seven figure story",
//   "New podcast episode out now",
// ];

// const KtnRedBanner = () => {
//   const loopedMessages = Array(10).fill(messages).flat(); // repeat messages for smooth scroll

//   return (
//     <div className="bg-red-600 overflow-hidden whitespace-nowrap py-4 cursor-pointer">
//       <div className="flex items-center gap-4 animate-marquee hover:[animation-play-state:paused] text-white text-md sm:text-xl font-bold px-4 w-max">
//         {loopedMessages.map((msg, index) => (
//           <React.Fragment key={index}>
//             <span>{msg}</span>
//             {index < loopedMessages.length - 1 && (
//               <Gem className="w-4 h-4 text-white opacity-70" />
//             )}
//           </React.Fragment>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default KtnRedBanner;



import React from "react";
import ktnLogoWhite from "../../Images/ktnLogo/ktnplus_yt.png";

const messages = [
  "New Podcast Episode out now",

    "Let Me Confess, an Afropreneurship special, out on Christmas day",

];

const KtnRedBanner = () => {
  const loopedMessages = Array(10).fill(messages).flat(); // repeat messages for smooth scroll

  return (
    <div className="overflow-hidden whitespace-nowrap py-4 cursor-pointer 
      backdrop-blur-md bg-gradient-to-r from-[#0c145b]/90 via-[#737373]/80 to-[#002772]/90 
      text-white">
      
      <div className="flex items-center gap-4 lg:gap-10 animate-marquee hover:[animation-play-state:paused] text-md sm:text-xl xl:text-2xl text-black  px-4 w-max">
        {loopedMessages.map((msg, index) => (
          <React.Fragment key={index}>
            <span>{msg}</span>
            {index < loopedMessages.length - 1 && (
              <img
                src={ktnLogoWhite}
                alt="KTN Logo"
                className="w-20 h-5 lg:w-32 lg:h-10 object-cover"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default KtnRedBanner;
