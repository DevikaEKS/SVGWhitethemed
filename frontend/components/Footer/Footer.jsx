import React from "react";
const socialIcons = {
 
  facebook: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-4 h-4"
    >
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h2V2h-3c-3.87 0-5 2.53-5 5.5v3H6v4h3v9h5v-9z" />
    </svg>
  ),
  twitter: ( // new X (Twitter) logo
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-4 h-4"
    >
      <path d="M17.21 3H20l-6.59 7.56L20.5 21h-6.32l-4.95-6.44L3.74 21H1l7.18-8.23L1 3h6.32l4.53 6.06L17.21 3zM16.07 19h1.75L8.09 5h-1.9l9.88 14z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" fill="currentColor"></path> <path d="M18 5C17.4477 5 17 5.44772 17 6C17 6.55228 17.4477 7 18 7C18.5523 7 19 6.55228 19 6C19 5.44772 18.5523 5 18 5Z" fill="currentColor"></path> <path fill-rule="evenodd" clip-rule="evenodd" d="M1.65396 4.27606C1 5.55953 1 7.23969 1 10.6V13.4C1 16.7603 1 18.4405 1.65396 19.7239C2.2292 20.8529 3.14708 21.7708 4.27606 22.346C5.55953 23 7.23969 23 10.6 23H13.4C16.7603 23 18.4405 23 19.7239 22.346C20.8529 21.7708 21.7708 20.8529 22.346 19.7239C23 18.4405 23 16.7603 23 13.4V10.6C23 7.23969 23 5.55953 22.346 4.27606C21.7708 3.14708 20.8529 2.2292 19.7239 1.65396C18.4405 1 16.7603 1 13.4 1H10.6C7.23969 1 5.55953 1 4.27606 1.65396C3.14708 2.2292 2.2292 3.14708 1.65396 4.27606ZM13.4 3H10.6C8.88684 3 7.72225 3.00156 6.82208 3.0751C5.94524 3.14674 5.49684 3.27659 5.18404 3.43597C4.43139 3.81947 3.81947 4.43139 3.43597 5.18404C3.27659 5.49684 3.14674 5.94524 3.0751 6.82208C3.00156 7.72225 3 8.88684 3 10.6V13.4C3 15.1132 3.00156 16.2777 3.0751 17.1779C3.14674 18.0548 3.27659 18.5032 3.43597 18.816C3.81947 19.5686 4.43139 20.1805 5.18404 20.564C5.49684 20.7234 5.94524 20.8533 6.82208 20.9249C7.72225 20.9984 8.88684 21 10.6 21H13.4C15.1132 21 16.2777 20.9984 17.1779 20.9249C18.0548 20.8533 18.5032 20.7234 18.816 20.564C19.5686 20.1805 20.1805 19.5686 20.564 18.816C20.7234 18.5032 20.8533 18.0548 20.9249 17.1779C20.9984 16.2777 21 15.1132 21 13.4V10.6C21 8.88684 20.9984 7.72225 20.9249 6.82208C20.8533 5.94524 20.7234 5.49684 20.564 5.18404C20.1805 4.43139 19.5686 3.81947 18.816 3.43597C18.5032 3.27659 18.0548 3.14674 17.1779 3.0751C16.2777 3.00156 15.1132 3 13.4 3Z" fill="currentColor"></path> </g></svg>
  ),
  linkedin: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-4 h-4"
    >
      <path d="M4.98 3.5c0 .87-.71 1.5-1.5 1.5s-1.5-.63-1.5-1.5S2.71 2 3.5 2s1.48.63 1.48 1.5zM2.5 8h2v14h-2V8zm7.5 0h2v1.5h.07a4.57 4.57 0 014.13-2.25c4.42 0 5.25 2.91 5.25 6.7V22h-2V12.7c0-2.31-.44-4-3.14-4-1.72 0-2.52 1.15-2.93 2.22V22h-2V8z" />
    </svg>
  ),
};


export default function Footer() {
  return (
    <footer className="text-gray-100 bg-[#fa6e43] relative overflow-hidden w-full footerarea px-3">
      {/* Pattern Background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, orange 1px, transparent 0)`,
            backgroundSize: "20px 20px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-1 pt-10 pb-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Location */}
          <div className="lg:col-span-3 space-y-8">
            <h2 className="text-2xl">
              <b>Location</b>
            </h2>
            <p>
              1/22 perumal kovil Street,
              <br />
              Barur(Po),Pochampalli(TK)
              <br />
              Krishnagiri(Dt)-635201
              <br />
              Tamilnadu,India.
            </p>
            <p>
              Plot No.136 ,7th Cross,
              <br />
              Behind Brooke Bond,Kamaraj Nagar,
              <br />
              Chinnaelasagiri,Sipcot,
              <br />
              Hosur,Krishnagiri(Dt)-635126,
              <br />
              Tamilnadu,India.
            </p>
        
          </div>
          {/* Quick Links */}
            <div className="lg:col-span-2 space-y-8">
            <h2 className="text-2xl">
              <b>Quick Links</b>
            </h2>
            <nav className="flex flex-col gap-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/industries", label: "Electcare Industries" },
                { href: "/contact", label: "Contact" },
              ].map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-white transition-all duration-300 font-medium"
                >
                  {link.label}
                </a>
              ))}
            </nav>
      
</div>
          {/* Services */}
          <div className=" lg:col-span-2 space-y-6">
            <h2 className="text-2xl">
              <b>Our Services</b>
            </h2>
            <nav className="flex flex-col gap-2">
              {[
                { href: "#", label: "Servicing" },
                { href: "#", label: "Repairing" },
                { href: "#", label: "Online Support" },
                { href: "#", label: "On-Site Support" },
                { href: "#", label: "Erection Support" },
                { href: "#", label: "Maintenance Support" },
                { href: "#", label: "Annual Maintenance Charges (AMC) " },
                { href: "#", label: "Comprehensive Maintenance Contract (CMC)" },
                { href: "#", label: "Retrofitting Solutions " },
                { href: "#", label: "Genuine Spares Supply" },
              ].map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-white transition-all duration-300 font-medium"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-6">
            <h2 className="text-2xl">
              <b>Contact</b>
            </h2>
            <div className="group">
              <a
                href="mailto:svgelectric@gmail.com"
                className="flex items-center space-x-4 text-white hover:text-orange-200 transition-all duration-300 group-hover:translate-x-1"
              >
                
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white transition-all duration-300">
                  <svg
                    className="w-5 h-5 text-white group-hover:text-orange-800"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="font-medium">svgelectric@gmail.com</span>
              </a>
            </div>
            <div className="group">
              <a
                href="mailto:venugopal@svgelectric.com"
                className="flex items-center space-x-4 text-white hover:text-orange-200 transition-all duration-300 group-hover:translate-x-1"
              >
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white transition-all duration-300">
                  <svg
                    className="w-5 h-5 text-white group-hover:text-orange-800"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="font-medium">venugopal@svgelectric.com</span>
              </a>
            </div>
            <div className="group">
              <a
                href="tel:+918870719804"
                className="flex items-center space-x-4 text-white hover:text-orange-200 transition-all duration-300 group-hover:translate-x-1"
              >
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white transition-all duration-300">
                  <svg
                    className="w-5 h-5 text-white group-hover:text-orange-800"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <span className="font-medium">+91 8870719804</span>
              </a>
            </div>
            <div className="group">
              <a
                href="tel:+916382792780"
                className="flex items-center space-x-4 text-white hover:text-orange-200 transition-all duration-300 group-hover:translate-x-1"
              >
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center group-hover:bg-white transition-all duration-300">
                  <svg className="w-5 h-5 text-white group-hover:text-orange-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <span className="font-medium">+91 6382792780</span>
              </a>
            </div>
          </div>

          {/* Social + Legal */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl">
              <b>Connect</b>
            </h2>
            <div className="flex space-x-3">
              {[
                
                { href: "#", label: "Facebook", icon: socialIcons.facebook },
                { href: "#", label: "Twitter", icon: socialIcons.twitter },
                { href: "#", label: "Instagram", icon: socialIcons.instagram },
                { href: "#", label: "LinkedIn", icon: socialIcons.linkedin },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-15 h-10 bg-white hover:bg-orange-200 transition-all duration-300 flex items-center justify-center rounded-lg group hover:scale-110"
                  aria-label={social.label}
                  target="_blank"
                >
                  {React.cloneElement(social.icon, {
                    className: "w-4 h-4 text-[#fa6e43]",
                  })}
                </a>
              ))}
            </div>

            {/* Legal Links */}
            <nav className="lg:col-span-2 space-y-4 pt-4">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                (link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="block text-white transition-all duration-300 hover:translate-x-2 font-medium text-sm"
                  >
                    {link}
                  </a>
                )
              )}
            </nav>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white pt-2">
          <p className="text-white text-sm font-medium text-center">
            &copy; {new Date().getFullYear()} Electcare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}