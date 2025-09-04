
import React from "react";

function AboutUs() {
  return (
    <div className="relative w-full h-screen overflow-hidden entirebg">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="./v1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Content */}
      <section className="relative z-10 py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-light mb-6  tracking-tighter">
            About Us
          </h1>
          <p className="text-xl">
            We are the team having experience in DRIVES, AUTOMATION, ELECTRICAL PANELS, & CONTROL SYSTEM. We’re the professional team who understand what the customer needs and try to fulfil those requirements in appropriate span of time with affordable price. Delivering precision, innovation, and reliability in manufacturing since 2017.
          </p>
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center mt-6">
          <p className="text-xl my-6">
            At SVG Electric & Control Products, we’re more than manufacturers — we’re innovators, collaborators, and partners in shaping the future of industry alongside our clients.
          </p>
          <p className="text-lg  italic">
            "Your success is our blueprint."
          </p>
        </div>
      </section>
    </div>
  );
}

export default AboutUs;
