import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // Import Link from react-router-dom
import KickImage from "../../Images/KickLogo/KickLogo.svg";
import "./Navbar.css";

const Navbar = () => {
  const [showLinksNavbar, setShowLinksNavbar] = useState(true);
  const [navbarSlideIn, setNavbarSlideIn] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // States for dropdowns
  const [hoverGhostwriting, setHoverGhostwriting] = useState(false);
  const [hoverCopywriting, setHoverCopywriting] = useState(false);
  const [hoverMarketing, setHoverMarketing] = useState(false);

  useEffect(() => {
    setNavbarSlideIn(true); // Trigger the slide-in effect on component mount

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const threshold = 100; // Adjust this value as needed

      setShowLinksNavbar(currentScrollY <= threshold);
    };

    // Attach scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Clean up on unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isMobileMenuOpen]);

  const navbarClasses = showLinksNavbar
    ? "bg-[#14143a] p-4 fixed w-full z-10 top-16 transition-opacity duration-300 ease-in-out"
    : "bg-[#14143a] p-4 fixed w-full z-10 top-16 opacity-0 pointer-events-none";

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div>
      <nav className="bg-blue-100 fixed w-full z-10 top-0">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-16">
            <Link to="/" className="text-white text-lg font-bold">
              <img src={KickImage} alt="Logo" className="h-auto w-80" />
            </Link>
            <button
              className="text-black font-bold absolute right-4 lg:hidden"
              onClick={toggleMobileMenu}
            >
              {isMobileMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </nav>
      <nav
        className={`${navbarClasses} ${
          isMobileMenuOpen
            ? "fixed inset-0 bg-[#14143a] flex items-center justify-center pt-8"
            : "hidden"
        } lg:block`}
      >
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-center h-screen lg:h-auto">
            <div
              className="flex flex-col lg:flex-row space-y-2 lg:space-y-0 lg:space-x-4 nav-links-container"
              style={{ fontSize: "12px" }}
            >
              <Link
                to="/"
                className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                  navbarSlideIn ? "nav-link-slide-in nav-link-1" : ""
                }`}
              >
                Home
              </Link>
              <div
                className="relative"
                onMouseEnter={() => setHoverGhostwriting(true)}
                onMouseLeave={() => setHoverGhostwriting(false)}
              >
                <Link to="/ghostwriting">
                  <p
                    className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                      navbarSlideIn ? "nav-link-slide-in nav-link-2" : ""
                    }`}
                  >
                    Professional Ghostwriting
                  </p>
                </Link>

                {hoverGhostwriting && (
                  <div className="absolute top-8 left-0 bg-[#14143a] rounded-md shadow-lg p-4">
                    <Link
                      to="/friction"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Friction{" "}
                    </Link>
                    <Link
                      to="/self-help"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Self Help{" "}
                    </Link>
                    <Link
                      to="/children"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Children’s{" "}
                    </Link>
                    <Link
                      to="/speeches"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Speeches{" "}
                    </Link>
                    <Link
                      to="/blog-content"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Blog Content{" "}
                    </Link>
                    <Link
                      to="/business-books"
                      className="block px-4 py-2  text-gray-400 hover:text-white "
                    >
                      {" "}
                      Business Books{" "}
                    </Link>
                    <Link
                      to="/general-nonfiction"
                      className="block px-4 py-2 text-gray-400 hover:text-white  "
                    >
                      {" "}
                      General Nonfiction{" "}
                    </Link>
                    <Link
                      to="/memior-autobiograpghy"
                      className="block px-4 py-2 text-gray-400 hover:text-white  "
                    >
                      {" "}
                      Memoir/Autobiography{" "}
                    </Link>
                    <Link
                      to="/thought-leadership-pieces"
                      className="block px-4 py-2  text-gray-400 hover:text-white "
                    >
                      {" "}
                      Thought leadership pieces{" "}
                    </Link>
                  </div>
                )}
              </div>
              <div
                className="relative"
                onMouseEnter={() => setHoverCopywriting(true)}
                onMouseLeave={() => setHoverCopywriting(false)}
              >
                <Link to="/copywriting">
                  <p
                    className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                      navbarSlideIn ? "nav-link-slide-in nav-link-3" : ""
                    }`}
                  >
                    Persuasive Copywriting
                  </p>
                </Link>

                {hoverCopywriting && (
                  <div className="absolute top-8 left-0 bg-[#14143a] text-white rounded-md shadow-lg p-4">
                    <Link
                      to="/email-outreach"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Email Outreach
                    </Link>
                    <Link
                      to="/website-content"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      Website content
                    </Link>
                    <Link
                      to="/social-media-content"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Social media content
                    </Link>
                  </div>
                )}
              </div>
              <div
                className="relative"
                onMouseEnter={() => setHoverMarketing(true)}
                onMouseLeave={() => setHoverMarketing(false)}
              >
                <Link to="/marketing">
                  <p
                    className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                      navbarSlideIn ? "nav-link-slide-in nav-link-4" : ""
                    }`}
                  >
                    Marketing and Public Relations
                  </p>
                </Link>

                {hoverMarketing && (
                  <div className="absolute top-8 left-0 bg-[#14143a]  rounded-md shadow-lg p-4">
                    <Link
                      to="/sales-call-prompt"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Sales Call Prompt
                    </Link>
                    <Link
                      to="/brand-strategy"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      Brand Strategy
                    </Link>
                    <Link
                      to="/video-content-editing"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Video content editing
                    </Link>
                  </div>
                )}
              </div>
              <Link
                to="/readktn"
                className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                  navbarSlideIn ? "nav-link-slide-in nav-link-5" : ""
                }`}
              >
                Read KTN
              </Link>
              <a
                href="https://www.youtube.com/@KICKTHENARRATIVE"
                target="_blank"
                rel="noopener noreferrer"
                className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                  navbarSlideIn ? "nav-link-slide-in nav-link-6" : ""
                }`}
              >
                Watch KTN
              </a>
              <a
                href="https://paystack.com/pay/ktnplus"
                target="_blank"
                rel="noopener noreferrer"
                className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                  navbarSlideIn ? "nav-link-slide-in nav-link-6" : ""
                }`}
              >
                KTN Plus
              </a>
              <Link
                to="/contact-us"
                className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                  navbarSlideIn ? "nav-link-slide-in nav-link-7" : ""
                }`}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
