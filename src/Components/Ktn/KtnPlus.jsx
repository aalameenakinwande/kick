

import React from "react";
import KtnPlusSignalRoom from "../Ktn/KtnPlusSignalRoom";
import KtnPlusMediaPhotos from "../Ktn/KtnPlusMediaPhotos";
import KtnRedBanner from "../Ktn/KtnRedBanner";
import KBlog from "../Ktn/KBlog";
import KtnPodcast from "../Ktn/KtnPodcast";
import KtnMedia from "../Ktn/KtnMedia";
import KtnPlusOne from "./KtnPlusOne";
import { Helmet } from "react-helmet";
import BackToTop from "../Home/NewHome/BackToTop";
import BackHome from "../Home/NewHome/BackHome";
import KtnCard from "./KtnCard";
// import QrPopup from "./QrPopup";
// import QrImage from "../../Images/eventimages/qrcode.png"

const NewKtnPage = () => {
  return (
    <>
      <Helmet>
        <title>Kick The Narrative ( KTN )</title>

        <meta
          name="description"
          content="https://www.kickandcosynergy.com/ktn"
        />

        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.kickandcosynergy.com/ktn" />
      </Helmet>
      <main>
        <div className="overflow-hidden">
          <KtnPlusOne />
          <BackToTop />
          <BackHome />

          <KtnRedBanner />

          {/* Give IDs to target sections */}
                 <div id="live">

      <KtnCard />
                </div>

{/* 
       <div id="live">
            <KtnPlusSignalRoom />
          </div> */}

          
 <div id="podcast">
            <KtnPodcast />
          </div>
          <KtnMedia />

         


          <div id="afropreneurship">
            <KBlog />
          </div>

          <KtnPlusMediaPhotos />

                {/* <QrPopup qrImage={QrImage} /> */}

        </div>
      </main>
    </>
  );
};

export default NewKtnPage;
