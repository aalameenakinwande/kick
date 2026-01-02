import React from "react";

const KtnPlusPodcastListen = () => {
  return (
    <section className="bg-black py-10 px-4 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Intro Text */}
        <p className="text-sm font-semibold text-white uppercase mb-3">
          Listen to the most recent episode
        </p>

        {/* Episode Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-white leading-snug mb-6 max-w-5xl">
          [Outliers] Sssoundgawd: Ya Strata, Positioning, ‘333’ Vibes & Amapiano
          <br />
          [KTN+ Ep. #7]
        </h2>

        {/* Embed player */}
        <div className="mt-6">
          <iframe
            allow="autoplay *; encrypted-media *; fullscreen *"
            height="175"
            style={{ width: "100%", borderRadius: "12px", overflow: "hidden" }}
            sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation"
            src="https://embed.podcasts.apple.com/us/podcast/7-sssoundgawd-ya-strata-positioning-333-vibes-amapiano/id1796561728?i=1000714321111"
            title="Apple Podcast Player"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default KtnPlusPodcastListen;
