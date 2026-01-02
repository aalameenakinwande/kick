import React from "react";
import EventBannerImage from '../../Images/eventimages/webbanner.webp'

const KtnPlusMainBanner = () => {
  return (
    <section className="w-full bg-red-700">
      <img
        src={EventBannerImage}
        alt="KTN+ Banner"
        className="w-full h-40 object-contain"
      />
    </section>
  );
};

export default KtnPlusMainBanner;
