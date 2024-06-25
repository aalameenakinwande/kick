// Footer.js
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#14143a] text-gray-300 py-10 text-sm">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Kick & Co</h2>
            <p className="text-gray-400 text-sm">
              We Ghostwrite books and ensure they’re sold! Our Ghostwriting and
              Marketing services also cater to other brands’ products and
              offers. We create and market content that sells your offerings to
              your ideal audience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a
                    href="/ghostwriting"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Ghostwriting Service
                  </a>
                </li>
                <li>
                  <a
                    href="/copywriting"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Persuasive Copywriting
                  </a>
                </li>
                <li>
                  <a
                    href="/marketing"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Marketing and Public Relations
                  </a>
                </li>
                <li>
                  <a
                    href="/readktn"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Read KTN
                  </a>
                </li>   <li>
                  <a
                    href="https://paystack.com/pay/ktnplus"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-200"
                  >
                    KTN Plus
                  </a>
                </li>
                <li>
                  <a
                    href="/contact-us"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Contact Us
                  </a>
                </li> <li>
                  <a
                    href="/faq"
                    className="hover:text-white transition-colors duration-200"
                  >
                    Faq
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">
                Contact Us
              </h3>
              <p className="text-gray-400">
                Email:{" "}
                <a
                  href="mailto:info@kickandcosynergy.com"
                  className="hover:text-white transition-colors duration-200"
                >
                  info@kickandcosynergy.com
                </a>
                <br />
                Phone:{" "}
                <a
                  href="tel:+2349139070701"
                  className="hover:text-white transition-colors duration-200"
                >
                  +234 91-390-70701
                </a>
              </p>
              <div className="mt-4">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Follow Us
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="https://www.linkedin.com/company/kick-co-synergy-ltd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-200"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46C23.21 24 24 23.23 24 22.28V1.72C24 .77 23.21 0 22.23 0zM7.06 20.452H3.56V9h3.5v11.452zM5.308 7.578c-1.11 0-2.002-.896-2.002-2.001a2.002 2.002 0 012.002-2.002c1.11 0 2.001.896 2.001 2.002 0 1.105-.891 2.001-2.001 2.001zM20.453 20.452h-3.5v-5.688c0-1.356-.028-3.1-1.894-3.1-1.894 0-2.184 1.482-2.184 3.004v5.784h-3.5V9h3.36v1.563h.048c.468-.885 1.61-1.818 3.319-1.818 3.55 0 4.204 2.34 4.204 5.384v6.323z" />
                    </svg>
                  </a>
                  <a
                    href="https://x.com/kickandco?s=21&t=I3hvJ4XmHL1Sk_-jyLnuhg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-200"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.953 4.57a10.004 10.004 0 01-2.825.775 4.926 4.926 0 002.165-2.723 9.864 9.864 0 01-3.127 1.184 4.918 4.918 0 00-8.379 4.482A13.978 13.978 0 011.675 3.15a4.82 4.82 0 001.524 6.574 4.903 4.903 0 01-2.228-.616v.06a4.923 4.923 0 003.95 4.827 4.9 4.9 0 01-2.224.084 4.928 4.928 0 004.604 3.417 9.867 9.867 0 01-6.102 2.104c-.396 0-.79-.023-1.174-.067a13.924 13.924 0 007.548 2.212c9.057 0 14.01-7.496 14.01-13.986 0-.21-.005-.423-.014-.633A10.012 10.012 0 0024 4.59z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.youtube.com/@KICKTHENARRATIVE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors duration-200"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.499 6.203c-.282-1.049-1.093-1.867-2.147-2.129C19.38 3.5 12 3.5 12 3.5s-7.38 0-9.352.574C1.593 4.337.782 5.154.5 6.203.01 8.053 0 12 0 12s.01 3.947.5 5.797c.282 1.049 1.093 1.867 2.147 2.129 1.972.574 9.352.574 9.352.574s7.38 0 9.352-.574c1.054-.262 1.865-1.08 2.147-2.129.49-1.85.5-5.797.5-5.797s-.01-3.947-.5-5.797zM9.75 15.5v-7l6.25 3.5-6.25 3.5z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-10">
          <p>
            &copy; {new Date().getFullYear()} Kick & Co. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
