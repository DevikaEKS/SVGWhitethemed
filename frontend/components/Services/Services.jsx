import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
const steps = [
 
  {
    image: "./2.png",
    title: "Service 1 — Service",
    description:
      "We provide professional servicing to keep your equipment in peak condition. Regular servicing not only improves efficiency but also helps detect potential issues before they escalate into major problems.",
    time: "1",
    subtext: "",
  },
  {
    image: "./6.png",
    title: "Service 2 — Repairing",
    description:
      "From minor repairs to complex issues, we ensure minimal downtime and reliable performance.",
    time: "2",
    subtext: "",
  },
  {
    image: "./4.png",
    title: "Service 3 — Annual Maintenance Charges (AMC)",
    description:
      "Our AMC packages provide you with planned maintenance on a yearly basis at a predictable cost. With regular visits and inspections, we help reduce the risk of breakdowns and improve system performance.",
    time: "3",
    subtext: "",
  },
  {
    image: "./5.png",
    title: "Service 4 — Comprehensive Maintenance Contract (CMC)",
    description:
      "Our CMC offers complete coverage for all your equipment needs, going beyond AMC. This includes routine servicing, repair work, and even replacement of parts when required.",
    time: "4",
    subtext: "",
  },
   {
    image: "./12.png",
    title: "Service 5 — Genuine Spares Supply",
    description:
      "We provide only genuine and high-quality spare parts that match your equipment’s specifications. Using authentic spares ensures the safety, reliability, and long-lasting performance of your machinery",
    time: "5",
    subtext: "",
  },
  {
    image: "./6.png",
    title: "Service 6 — Erection Support",
    description:
      "Proper installation is key to safe and efficient operations, and that’s where our erection support comes in. We handle the entire process of equipment erection with precision and care, ensuring correct alignment and setup.",
    time: "6",
    subtext: "",
  },
  {
    image: "./5.png",
    title: "Service 7 — On Site Support",
    description:
      "Our on-site support services bring technical expertise directly to your location. Whether it’s troubleshooting, repairs, or optimization, our specialists provide hands-on assistance tailored to your needs.",
    time: "7",
    subtext: "",
  },
  {
    image: "./8.png",
    title: "Service 8 — Retrofitting Solutions",
    description:
      "We specialize in retrofitting solutions that modernize your existing systems. By upgrading outdated machinery with advanced components, we help improve efficiency and performance without requiring complete replacement.",
    time: "8",
    subtext: "",
  },
  {
    image: "./9.png",
    title: "Service 9 — Maintenance Support",
    description:
      "Our maintenance support covers everything from routine care to emergency response. With dedicated teams, we ensure that your equipment receives timely attention to prevent breakdowns and optimize performance.",
    time: "9",
    subtext: "",
  },
  {
    image: "./11.png",
    title: "Service 10 — Online Support",
    description:
      "With our online support, help is just a click away. We provide remote troubleshooting and expert guidance to resolve issues quickly, reducing the need for physical visits",
    time: "10",
    subtext: "",
  },
 
  
  
];

export default function Service() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevStep = () => {
    setCurrentIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
  };

  const nextStep = () => {
    setCurrentIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center p-6 space-y-6">
      <h1 className="text-4xl md:text-5xl font-light text-center py-4 text-[#FF4D00] tracking-tighter">
        Our Services
      </h1>

      {/* Header Card */}
      <div className="bgt rounded-xl p-6 w-full max-w-6xl text-center">
        <h3 className="text-[#0f172a] text-lg font-semibold tracking-wide">
          Services
        </h3>
        <p className="txtpart max-w-2xl mx-auto mt-2">
          Explore our comprehensive range of solutions designed to simplify your
          operations and accelerate business growth.
        </p>
      </div>

      {/* Carousel Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl w-full">
        <div className="relative flex items-center justify-center rounded-sm overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center gap-3 flex-wrap -z-10">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`w-4 h-4 md:w-4 md:h-4 rounded-full transition-all duration-500 p-2 
                ${i === currentIndex ? "bg-[#FF4D00] scale-110 opacity-80" : "bg-gray-200 opacity-40"}`}
              />
            ))}
          </div>

          {/* Foreground Image */}
          <img
            src={steps[currentIndex].image}
            alt={steps[currentIndex].title}
            className="rounded-lg object-cover relative z-10"
          />
        </div>

        {/* Middle Content */}
        <div className="bgt rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-[#FF4D00] text-2xl font-semibold mb-4">
              {steps[currentIndex].title}
            </h2>
            <p className="txtpart leading-relaxed">
              {steps[currentIndex].description}
            </p>
          </div>
          <div className="mt-6">
            <span className="text-[#FF4D00] text-3xl font-semibold">
              {steps[currentIndex].time}
            </span>
            <span className="text-[#FF4D00] ml-1">
              {steps[currentIndex].timeLabel}
            </span>
            <p className="text-[#FF4D00] text-sm">
              {steps[currentIndex].subtext}
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="bgt rounded-xl p-6 flex flex-col justify-between">
          {/* Carousel Controls */}
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full  ${
                    i === currentIndex ? "bg-[#FF4D00]" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <div className="flex space-x-4">
              <button
                onClick={prevStep}
                className="text-[#FF4D00] hover:text-orange-500"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextStep}
                className="text-[#FF4D00] hover:text-orange-500"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* CTA */}
          <div>
            <Link
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "instant" })
              }
              to={"/contact"}
              className="bg-[#FF4D00] hover:bg-[#e64500] text-white py-2 px-4 rounded-lg font-medium flex items-center space-x-2"
            >
              <Calendar size={16} />
              <span>Contact Us</span>
            </Link>
            <p className="txtpart text-sm mt-4">Contact us to process in action.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
