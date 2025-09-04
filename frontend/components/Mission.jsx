import React, { useEffect, useState, useRef } from "react";
import "./Mission.css";

export default function Mission() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const missionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (missionRef.current) {
        const rect = missionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        let progress = 1 - rect.top / windowHeight;
        progress = Math.min(Math.max(progress, 0), 1);
        setScrollPercent(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen text-white flex items-center w-full 
                 px-6 sm:px-10 md:px-20 lg:px-32 xl:px-40 py-20"
      style={{
        backgroundImage:
          'url("https://www.hdwallpapers.in/download/moon_planet_space_black_wallpaper_dark_sky_background_hd_space-1920x1080.jpg")',
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        backgroundPosition: "center",
        overflow: "hidden",
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {/* Mission */}
        <div>
          <h2
            ref={missionRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 text-orange-600 font-extrabold"
          >
            MISSION
          </h2>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed font-bold">
            Our Mission at Electcare Solutions is to deliver exceptional electrical services that enhance operational efficiency,
safety, and reliability for our clients. We are committed to providing innovative solutions, expert troubleshooting, and timely maintenance across industries, ensuring that every system we service operates at peak performance. By
continuously advancing our knowledge and expertise, we strive to be a trusted partner, focused on delivering highquality service, fostering long-term

          </p>
        </div>

        {/* Spacer or image area */}
        <div></div>

        {/* Empty spacer for symmetry */}
        <div></div>

        {/* Vision */}
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 text-orange-600 font-extrabold">
            VISION
          </h2>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed font-bold">
            Our vision at Electcare Solutions is to become a global leader in providing
exceptional electrical services, industrial automation support, and reliable
maintenance solutions. We aim to set
industry standards through innovation, tailored service offerings, and a
commitment to enhancing efficiency, reliability, and sustainability,
empowering industries for long-term success and fostering growth for all stakeholders.

          </p>
        </div>
      </div>
    </div>
  );
}
