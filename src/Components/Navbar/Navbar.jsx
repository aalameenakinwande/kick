import React, { useState, useEffect } from "react";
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
            <a href="/" className="text-white text-lg font-bold">
              <img src={KickImage} alt="Logo" className="h-auto w-80" />
            </a>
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
              <a
                href="/"
                className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                  navbarSlideIn ? "nav-link-slide-in nav-link-1" : ""
                }`}
              >
                Home
              </a>
              <div
                className="relative"
                onMouseEnter={() => setHoverGhostwriting(true)}
                onMouseLeave={() => setHoverGhostwriting(false)}
              >
                <a href="/ghostwriting">
                  <p
                    className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                      navbarSlideIn ? "nav-link-slide-in nav-link-2" : ""
                    }`}
                  >
                    Professional Ghostwriting
                  </p>
                </a>

                {hoverGhostwriting && (
                  <div className="absolute top-8 left-0 bg-[#14143a] rounded-md shadow-lg p-4">
                    <a
                      href="/friction"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Friction{" "}
                    </a>
                    <a
                      href="/self-help"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Self Help{" "}
                    </a>
                    <a
                      href="/children"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Children’s{" "}
                    </a>
                    <a
                      href="/speeches"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Speeches{" "}
                    </a>
                    <a
                      href="/blog-content"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Blog Content{" "}
                    </a>
                    <a
                      href="/business-books"
                      className="block px-4 py-2  text-gray-400 hover:text-white "
                    >
                      {" "}
                      Business Books{" "}
                    </a>
                    <a
                      href="/general-nonfiction"
                      className="block px-4 py-2 text-gray-400 hover:text-white  "
                    >
                      {" "}
                      General Nonfiction{" "}
                    </a>
                    <a
                      href="/memior-autobiograpghy"
                      className="block px-4 py-2 text-gray-400 hover:text-white  "
                    >
                      {" "}
                      Memoir/Autobiography{" "}
                    </a>
                    <a
                      href="/thought-leadership-pieces"
                      className="block px-4 py-2  text-gray-400 hover:text-white "
                    >
                      {" "}
                      Thought leadership pieces{" "}
                    </a>
                  </div>
                )}
              </div>
              <div
                className="relative"
                onMouseEnter={() => setHoverCopywriting(true)}
                onMouseLeave={() => setHoverCopywriting(false)}
              >
                <a href="/copywriting">
                  <p
                    className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                      navbarSlideIn ? "nav-link-slide-in nav-link-3" : ""
                    }`}
                  >
                    Persuasive Copywriting
                  </p>
                </a>

                {hoverCopywriting && (
                  <div className="absolute top-8 left-0 bg-[#14143a] text-white rounded-md shadow-lg p-4">
                    <a
                      href="/email-outreach"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Email Outreach
                    </a>
                    <a
                      href="/website-content"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      Website content
                    </a>
                    <a
                      href="/social-media-content"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Social media content
                    </a>
                  </div>
                )}
              </div>
              <div
                className="relative"
                onMouseEnter={() => setHoverMarketing(true)}
                onMouseLeave={() => setHoverMarketing(false)}
              >
                <a href="/marketing">
                  <p
                    className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                      navbarSlideIn ? "nav-link-slide-in nav-link-4" : ""
                    }`}
                  >
                    Marketing and Public Relations
                  </p>
                </a>

                {hoverMarketing && (
                  <div className="absolute top-8 left-0 bg-[#14143a]  rounded-md shadow-lg p-4">
                    <a
                      href="/sales-call-prompt"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Sales Call Prompt
                    </a>
                    <a
                      href="/brand-strategy"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      Brand Strategy
                    </a>
                    <a
                      href="/video-content-editing"
                      className="block px-4 py-2 text-gray-400 hover:text-white "
                    >
                      {" "}
                      Video content editing
                    </a>
                  </div>
                )}
              </div>
              <a
                href="/readktn"
                className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                  navbarSlideIn ? "nav-link-slide-in nav-link-5" : ""
                }`}
              >
                Read KTN
              </a>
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
              <a
                href="/contact-us"
                className={`text-gray-400 hover:text-white px-3 py-2 rounded-md font-medium ${
                  navbarSlideIn ? "nav-link-slide-in nav-link-7" : ""
                }`}
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
