import React, { useEffect, Suspense, lazy } from 'react';
import { useParams } from 'react-router-dom';
import { webinarData } from './webinarData';
import AOS from 'aos';
import { Link } from 'react-router-dom';
import { FaLongArrowAltLeft } from "react-icons/fa";
import 'aos/dist/aos.css';

// Lazy-load icons to reduce initial bundle size
const FaFacebookF = lazy(() => import('react-icons/fa').then(mod => ({ default: mod.FaFacebookF })));
const FaTwitter = lazy(() => import('react-icons/fa').then(mod => ({ default: mod.FaTwitter })));
const FaTelegramPlane = lazy(() => import('react-icons/fa').then(mod => ({ default: mod.FaTelegramPlane })));

const WebinarPage = () => {
  const { name } = useParams();
  const webinar = webinarData.find(w => w.name === name);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
    });
  }, []);

  if (!webinar) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <h2 className="text-3xl font-bold">Webinar not found</h2>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen">
     

      {/* Hero Section */}
<div className="relative w-full max-w-5xl mx-auto pt-40 xl:pt-56 px-4 lg:px-0 rounded-lg" data-aos="fade-up">
<Link
  to="/ktn+"
  className="absolute top-28 xl:top-44 left-4 z-50 flex items-center space-x-2 text-gray-400 text-sm font-semibold hover:text-red-500 transition"
  data-aos="fade-down"
>
  <FaLongArrowAltLeft size={20} />
  <span>Back</span>
</Link>

  <img
    src={webinar.image}
    alt={webinar.title}
    className="w-full h-[450px] object-cover rounded-b-lg shadow-lg"
    loading="lazy"
  />
  <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center rounded-b-lg pt-44">
    <button className="bg-[#C92A2A] text-white font-semibold text-md px-6 py-3 lg:px-9 lg:py-5 text-md xl:text-xl rounded-full transition transform hover:scale-105">
Buy Now    </button>
  </div>
</div>


      {/* Main Content */}
      <div className="mx-auto px-4 py-12">
        <h1 className="text-2xl md:text-4xl xl:text-5xl font-bold text-start mb-4 max-w-5xl mx-auto" data-aos="fade-up">
          {webinar.title}
        </h1>

        <p
          className="text-md md:text-xl text-gray-300 mb-8 leading-relaxed max-w-5xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {webinar.description}
        </p>

        {/* Social Share Icons */}
 <Suspense fallback={<div className="text-gray-400 max-w-5xl mx-auto">Loading social icons...</div>}>
  <div className="flex space-x-5 mb-12 justify-start max-w-5xl mx-auto" data-aos="fade-up" data-aos-delay="200">
    <a
      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-400 hover:text-white transition-colors"
      aria-label="Share on Facebook"
    >
      <FaFacebookF size={22} />
    </a>
    <a
      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
        `${webinar.title} - ${webinar.description.slice(0, 100)}...`
      )}&url=${encodeURIComponent(window.location.href)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-400 hover:text-white transition-colors"
      aria-label="Share on Twitter"
    >
      <FaTwitter size={22} />
    </a>
    <a
      href={`https://t.me/share/url?url=${encodeURIComponent(
        window.location.href
      )}&text=${encodeURIComponent(webinar.title)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-400 hover:text-white transition-colors"
      aria-label="Share on Telegram"
    >
      <FaTelegramPlane size={22} />
    </a>
  </div>
</Suspense>


        {/* Extras Section */}
        <div data-aos="fade-up" data-aos-delay="300" className='max-w-7xl mx-auto'>
          <h2 className="text-2xl lg:text-3xl font-semibold mb-6 border-b border-gray-700 pb-2">More Resources</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {webinar.extras.slice(0, 5).map((extra, idx) => (
              <div
                key={idx}
                className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                data-aos="fade-up"
                data-aos-delay={`${400 + idx * 100}`}
              >
                <img
                  src={extra.image}
                  alt={extra.title}
                  className="w-full h-40 object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <p className="text-gray-200 font-medium text-center">{extra.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebinarPage;
