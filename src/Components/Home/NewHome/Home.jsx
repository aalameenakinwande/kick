import { useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import HomeHero from "./HomeHero";
import TestimonialSlider from "./TestimonialSlider";
import Price from "./Price";
import Faq from "./Faq";
import Evolved from "./Evolved";
import HomeBanner from "./HomeBanner";
import ResponsiveCarousel from "./ResponsiveWorkflow";
import IdealClients from "./IdealClients";
import IntereactNewsletter from "../../Interact/IntereactNewsletter";
import { Helmet } from "react-helmet";


const Home = () => {
  const priceRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#offers" && priceRef.current) {
      priceRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <>

       <Helmet>
        <title>KICK & CO</title>

        <meta
          name="description"
          content="https://www.kickandcosynergy.com/"
        />

        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.kickandcosynergy.com/" />
      </Helmet>


   <main className="font-playfair">


      <HomeHero />
      <ResponsiveCarousel />
       <div id="price-section" ref={priceRef}>
        <Price />
      </div>
      <TestimonialSlider />
     
      {/* Section Separator */}
      <div className="w-full h-6 bg-gradient-to-b from-black to-[#0f0f0f]" />
      <IdealClients />
      <div className="w-full h-6 bg-gradient-to-b from-black to-[#0f0f0f]" />
      <Evolved />
      <Faq />
      <HomeBanner />
      {/* <IntereactNewsletter /> */}


   </main>


    </>
  );
};

export default Home;



