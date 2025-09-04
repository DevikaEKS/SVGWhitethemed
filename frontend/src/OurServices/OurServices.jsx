import React from "react";
import { motion } from "framer-motion";

// Example service list
const services = [
  { title: "VFD'S & DC DRIVES"},
  { title: "PLC and HMI" },
  { title: "Programming" },
  { title: "Commisioning"},
  { title: "Re-Commisioning"},
  { title: "General Electric Systems"},
];

// Color sequence
const colors = ["bg-orange-200", "bg-red-200", "bg-green-200"];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.4, duration: 0.8, ease: "easeOut" },
  }),
};

function OurServices() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center px-8 md:px-16 py-16 bg-gradient-to-r from-orange-50 to-red-50">
      {/* Left Section */}
      <div className="flex-1 text-center md:text-left mb-12 md:mb-0">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-800">
          What We Serve
        </h1>
        <p className="mt-4 text-gray-600 max-w-md">
          We provide world-class automation and control solutions tailored for
          your industry needs. From design to execution, we’ve got you covered.
        </p>
      </div>

      {/* Right Section - Service Cards */}
      <div className="flex-1 grid gap-6">
        {services.map((service, index) => (
          <motion.div
            key={index}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className={`p-6 rounded-2xl shadow-md ${
              colors[index % colors.length]
            }`}
          >
            <h3 className="text-xl font-semibold text-gray-800">
              {service.title}
            </h3>
          
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default OurServices;
