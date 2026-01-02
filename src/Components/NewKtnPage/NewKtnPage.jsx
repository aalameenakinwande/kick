import React, { useRef } from "react";
import KtnPlusHero from "../Ktn/KtnPlusHero";
// import KtnPlusProposition from "./KtnPlusProposition";
import KtnPlusSignalRoom from "../Ktn/KtnPlusSignalRoom";
import KtnPlusOffering from "../Ktn/KtnPlusOffering";
// import KtnPlusMasterclass from "../Ktn/KtnPlusMasterclass";
import KtnPlusMediaPhotos from "../Ktn/KtnPlusMediaPhotos";
// import KtnPlusKtn from "./KtnPlusKtn";
// import IntereactNewsletter from "../Interact/IntereactNewsletter";
// import KtnPlusWebiner from "../Ktn/KtnPlusWebiner";
import KtnPlusScrollBanner from "../Ktn/KtnPlusScrollBanner";
import KtnRedBanner from "../Ktn/KtnRedBanner";
// import KPod from "./KPod";
import KBlog from "../Ktn/KBlog";
// import AboutKalu from "./AboutKalu";
import KtnPlusGift from "../Ktn/KtnPlusGift";
// import KtnPlusSocials from "./KtnPlusSocials";
import KtnPodcast from "../Ktn/KtnPodcast";
import KtnMedia from "../Ktn/KtnMedia";
import KtnOriginals from "../Ktn/KtnOriginals";
// import KtnPlusPodcastListen from "./KtnPlusPodcastListen";
// import KtnModalEvent from "./KtnModalEvent";

const NewKtnPage = () => {
  // const webinerRef = useRef(null);
  const masterclassRef = useRef(null);

  // const scrollToWebiner = () => {
  //   if (webinerRef.current) {
  //     webinerRef.current.scrollIntoView({ behavior: "smooth" });
  //   }
  // };

  const scrollToMasterclass = () => {
    if (masterclassRef.current) {
      masterclassRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="overflow-hidden">
      <KtnPlusHero />
      <KtnRedBanner scrollToMasterclass={scrollToMasterclass} />
      {/* <KtnModalEvent /> */}

      <KtnPlusScrollBanner />
      <KtnPlusSignalRoom />
      {/* <KtnPlusOffering scrollToWebiner={scrollToWebiner} /> */}
            <KtnOriginals />      <KtnPlusOffering  />


      {/* <KtnPlusProposition /> */}

      {/* Attach the ref here */}
      {/* <div ref={masterclassRef}>
        <KtnPlusMasterclass />
      </div> */}

      <KtnMedia />
      <KtnPodcast />
      {/* <KtnPlusSocials /> */}
      {/* <KtnPlusKtn /> */}
      {/* <KtnPlusPodcastListen /> */}
      {/* <KPod /> */}
      <KBlog />
            <KtnPlusMediaPhotos />


      {/* <div ref={webinerRef}>
        <KtnPlusWebiner />
      </div> */}

      {/* <AboutKalu /> */}
      {/* <IntereactNewsletter /> */}
      <KtnPlusGift />
    </div>
  );
};

export default NewKtnPage;
