// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import { FaIndustry } from "react-icons/fa";
// import { GiCementShoes } from "react-icons/gi";
// import { GiSugarCane } from "react-icons/gi";
// import { GiClothes } from "react-icons/gi";
// import { GiChemicalDrop } from "react-icons/gi";
// import { GiPaper } from "react-icons/gi";
// import { MdLocalDrink } from "react-icons/md";

// const industries = [
//   {
//     name: "Cement",
//     icon: <GiCementShoes size={30} />,
//     description:
//       "The cement industry is vital in infrastructure, providing the foundation for modern construction.",
//   },
//   {
//     name: "Sugar",
//     icon: <GiSugarCane size={30} />,
//     description:
//       "Sugar industries process raw materials into refined sugar for beverages and food products.",
//   },
//   {
//     name: "Beverages",
//     icon: <MdLocalDrink size={30} />,
//     description:
//       "The beverage industry produces and distributes drinks worldwide, from soft drinks to energy beverages.",
//   },
//   {
//     name: "Chemicals",
//     icon: <GiChemicalDrop size={30} />,
//     description:
//       "The chemical industry drives innovation across pharmaceuticals, agriculture, and manufacturing.",
//   },
//   {
//     name: "Paper",
//     icon: <GiPaper size={30} />,
//     description:
//       "Paper industries provide essential materials for education, communication, and packaging.",
//   },
//   {
//     name: "Textile",
//     icon: <GiClothes size={30} />,
//     description:
//       "The textile industry creates fabrics and garments, playing a major role in fashion and lifestyle.",
//   },
// ];

// export default function IndustrySection() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const activeIndustry = industries[activeIndex];

//   return (
//     <div className="flex flex-col lg:flex-row items-center justify-center gap-10 py-16 px-6">
//       {/* Left Text Section */}
//       <div className="lg:w-1/2 space-y-4">
//         <h2 className="text-2xl font-bold text-red-600">
//           Electcare Industries
//         </h2>
//         <p className="text-gray-700 leading-relaxed">
//           {activeIndustry.description}
//         </p>
//         <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-md transition">
//           View More
//         </button>
//       </div>

//       {/* Right Circle Layout */}
//       <div className="relative w-[350px] h-[350px] flex items-center justify-center">
//         {/* Center Icon (Rotating when active changes) */}
//         <motion.div
//           key={activeIndustry.name}
//           initial={{ rotate: -180, scale: 0.5, opacity: 0 }}
//           animate={{ rotate: 0, scale: 1, opacity: 1 }}
//           transition={{ duration: 0.6 }}
//           className="w-28 h-28 rounded-full border-2 border-green-400 flex items-center justify-center bg-white shadow-lg"
//         >
//           {activeIndustry.icon}
//         </motion.div>

//         {/* Outer Icons in Circle */}
//         <div className="absolute inset-0 flex items-center justify-center">
//           {industries.map((ind, i) => {
//             const angle = (i / industries.length) * (2 * Math.PI);
//             const x = Math.cos(angle) * 140;
//             const y = Math.sin(angle) * 140;
//             return (
//               <motion.div
//                 key={i}
//                 onClick={() => setActiveIndex(i)}
//                 whileHover={{ scale: 1.1 }}
//                 className={`absolute w-20 h-20 rounded-full border-2 flex items-center justify-center cursor-pointer transition ${
//                   activeIndex === i
//                     ? "border-red-500 bg-red-50"
//                     : "border-red-300 bg-white"
//                 }`}
//                 style={{ transform: `translate(${x}px, ${y}px)` }}
//               >
//                 {ind.icon}
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }


// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FaIndustry } from "react-icons/fa";
// import { GiCementShoes, GiSugarCane, GiClothes, GiChemicalDrop, GiPaper } from "react-icons/gi";
// import { MdLocalDrink } from "react-icons/md";

// const industries = [
//   {
//     name: "Cement",
//     icon: <GiCementShoes size={30} />,
//     description: "The cement industry is vital in infrastructure, providing the foundation for modern construction.",
//   },
//   {
//     name: "Sugar",
//     icon: <GiSugarCane size={30} />,
//     description: "Sugar industries process raw materials into refined sugar for beverages and food products.",
//   },
//   {
//     name: "Beverages",
//     icon: <MdLocalDrink size={30} />,
//     description: "The beverage industry produces and distributes drinks worldwide, from soft drinks to energy beverages.",
//   },
//   {
//     name: "Chemicals",
//     icon: <GiChemicalDrop size={30} />,
//     description: "The chemical industry drives innovation across pharmaceuticals, agriculture, and manufacturing.",
//   },
//   {
//     name: "Paper",
//     icon: <GiPaper size={30} />,
//     description: "Paper industries provide essential materials for education, communication, and packaging.",
//   },
//   {
//     name: "Textile",
//     icon: <GiClothes size={30} />,
//     description: "The textile industry creates fabrics and garments, playing a major role in fashion and lifestyle.",
//   },
// ];

// export default function IndustrySection() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const activeIndustry = industries[activeIndex];

//   return (
//     <div className="flex flex-col lg:flex-row items-center justify-center gap-10 py-16 px-6 bg-gray-50">
//       {/* Left Text Section */}
//       <div className="lg:w-1/2 space-y-4">
//         <h2 className="text-2xl font-bold text-red-600">Electcare Industries</h2>
//         <AnimatePresence mode="wait">
//           <motion.p
//             key={activeIndustry.name}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.3 }}
//             className="text-gray-700 leading-relaxed"
//           >
//             {activeIndustry.description}
//           </motion.p>
//         </AnimatePresence>
//         <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-md transition">
//           View More
//         </button>
//       </div>

//       {/* Right Circle Layout */}
//       <div className="relative w-[350px] h-[350px] flex items-center justify-center">
//         {/* Center Icon with animation */}
//         <motion.div
//           key={activeIndustry.name}
//           initial={{ scale: 0, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 0.5 }}
//           className="absolute w-28 h-28 rounded-full border-2 border-green-400 flex items-center justify-center bg-white shadow-lg z-10"
//         >
//           {activeIndustry.icon}
//           <span className="absolute -bottom-8 text-sm font-medium text-gray-800">
//             {activeIndustry.name}
//           </span>
//         </motion.div>

//         {/* Outer Icons in Circle */}
//         {industries.map((industry, index) => {
//           if (index === activeIndex) return null; // Skip active industry in outer circle
          
//           const angle = (index / industries.length) * 360;
//           const radian = (angle * Math.PI) / 180;
//           const radius = 140; // Distance from center
//           const x = Math.cos(radian) * radius;
//           const y = Math.sin(radian) * radius;
          
//           return (
//             <motion.div
//               key={industry.name}
//               onClick={() => setActiveIndex(index)}
//               initial={{ x: 0, y: 0, scale: 1 }}
//               animate={{ x, y, scale: 1 }}
//               whileHover={{ scale: 1.1 }}
//               transition={{ type: "spring", stiffness: 100 }}
//               className="absolute w-16 h-16 rounded-full border-2 border-red-300 flex items-center justify-center cursor-pointer bg-white shadow-md"
//             >
//               {industry.icon}
//             </motion.div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GiSugarCane, GiClothes, GiChemicalDrop} from "react-icons/gi";
import { MdLocalDrink } from "react-icons/md";
import { FaIndustry,FaTint,FaCogs,FaRegFileAlt} from "react-icons/fa";

const industries = [
  {
    name: "Cement",
    icon: <FaIndustry size={30} />,
    description: "The cement industry is vital in infrastructure, providing the foundation for modern construction.",
  },
  {
    name: "Sugar",
    icon: <GiSugarCane size={30} />,
    description: "Sugar industries process raw materials into refined sugar for beverages and food products.",
  },
  {
    name: "Beverages",
    icon: <MdLocalDrink  size={30} />,
    description: "The beverage industry produces and distributes drinks worldwide, from soft drinks to energy beverages.",
  },
  {
    name: "Chemicals",
    icon: <GiChemicalDrop size={30} />,
    description: "The chemical industry drives innovation across pharmaceuticals, agriculture, and manufacturing.",
  },
  {
    name: "Steel",
    icon: <FaCogs size={30} />,
    description: "The Steel industry creates fabrics and garments, playing a major role in fashion and lifestyle.",
  },
  {
    name: "Paper",
    icon: <FaRegFileAlt size={30} />,
    description: "Paper industries provide essential materials for education, communication, and packaging.",
  },
  
  {
    name: "Water",
    icon: <FaTint size={30}  />,
    description: "Water Treatment Plant",
    },
];
export default function IndustrySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndustry = industries[activeIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % industries.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
    <h1 className="text-4xl md:text-5xl font-light my-6 text-center tracking-tight pt-30 ">
            Electcare Industries
          </h1>
    <div className="flex flex-col lg:flex-row items-center justify-center gap-10 py-10 px-6 bg-gray-50"> 
      <div className="lg:w-1/2 space-y-2">
        <AnimatePresence mode="wait">
  <motion.h1
    key={activeIndustry.name + "-title"}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
    className="text-xxl font-semibold text-red-600"
  >
    {activeIndustry.name}
  </motion.h1>
  <motion.p
    key={activeIndustry.name + "-desc"}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
    className="text-gray-700 leading-relaxed mt-2"
  >
    {activeIndustry.description}
  </motion.p>
</AnimatePresence>   
      </div>
      <div className="relative w-[350px] h-[350px] flex items-center justify-center">
        <motion.div
          key={activeIndustry.name}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute w-28 h-28 rounded-full border-2 border-green-400 flex items-center justify-center bg-white shadow-lg z-10"
        >
          {activeIndustry.icon}
          <span className="absolute -bottom-8 text-sm font-medium text-gray-800">
            {activeIndustry.name}
          </span>
        </motion.div>

        {/* Outer Icons in Circle */}
    {industries.map((industry, index) => {
  if (index === activeIndex) return null; // skip active one

  const outerCount = industries.length - 1;
  const adjustedIndex = index > activeIndex ? index - 1 : index;

  const angle = (adjustedIndex / outerCount) * 360;
  const radian = (angle * Math.PI) / 180;
  const radius = 140;
  const x = Math.cos(radian) * radius;
  const y = Math.sin(radian) * radius;

  return (
    <motion.div
      key={industry.name}
      onClick={() => setActiveIndex(index)}
      layout   
      animate={{ x, y }}
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 15,
      }}
      whileHover={{ scale: 1.1 }}
      className="absolute w-16 h-16 rounded-full border-2 border-red-300 flex items-center justify-center cursor-pointer bg-white shadow-md"
    >
      {industry.icon}
    </motion.div>
  );
})}
      </div>
    </div>
    </>
  );
}


// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { GiSugarCane, GiClothes, GiChemicalDrop } from "react-icons/gi";
// import { MdLocalDrink } from "react-icons/md";
// import { FaIndustry, FaTint, FaCogs, FaRegFileAlt } from "react-icons/fa";

// const industries = [
//   { name: "Cement", icon: <FaIndustry size={30} />, description: "..." },
//   { name: "Sugar", icon: <GiSugarCane size={30} />, description: "..." },
//   { name: "Beverages", icon: <MdLocalDrink size={30} />, description: "..." },
//   { name: "Chemicals", icon: <GiChemicalDrop size={30} />, description: "..." },
//   { name: "Paper", icon: <FaRegFileAlt size={30} />, description: "..." },
//   { name: "Steel", icon: <FaCogs size={30} />, description: "..." },
//   { name: "Water Treatment Plant", icon: <FaTint size={30} />, description: "..." },
// ];

// export default function IndustrySection() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [rotation, setRotation] = useState(0);
//   const activeIndustry = industries[activeIndex];

//   // Auto-rotate center
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % industries.length);
//       setRotation((prev) => prev + 360 / (industries.length - 1)); // rotate outer icons
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="flex flex-col lg:flex-row items-center justify-center gap-10 py-16 px-6 bg-gray-50">
//       <div className="lg:w-1/2 space-y-4">
//         <h2 className="text-2xl font-bold text-red-600">Electcare Industries</h2>
//         <AnimatePresence mode="wait">
//           <motion.p
//             key={activeIndustry.name}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.3 }}
//             className="text-gray-700 leading-relaxed"
//           >
//             {activeIndustry.description}
//           </motion.p>
//         </AnimatePresence>
//       </div>

//       {/* Circle Layout */}
//       <div className="relative w-[350px] h-[350px] flex items-center justify-center">
//         {/* Center Icon */}
//         <motion.div
//           key={activeIndustry.name}
//           initial={{ scale: 0, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 0.5 }}
//           className="absolute w-28 h-28 rounded-full border-2 border-green-400 flex items-center justify-center bg-white shadow-lg z-10"
//         >
//           {activeIndustry.icon}
//           <span className="absolute -bottom-8 text-sm font-medium text-gray-800">
//             {activeIndustry.name}
//           </span>
//         </motion.div>

//         {/* Outer Icons Container */}
//         <motion.div
//           animate={{ rotate: rotation }}
//           transition={{ type: "spring", stiffness: 100, damping: 15 }}
//           className="absolute inset-0 flex items-center justify-center"
//         >
//           {industries.map((industry, index) => {
//   const isActive = index === activeIndex;
//   const outerCount = industries.length - 1;
//   const adjustedIndex = index > activeIndex ? index - 1 : index;
//   const angle = (adjustedIndex / outerCount) * 360;
//   const radian = (angle * Math.PI) / 180;
//   const radius = 140;
//   const x = Math.cos(radian) * radius;
//   const y = Math.sin(radian) * radius;

//   return (
//     <motion.div
//       key={industry.name}
//       onClick={() => setActiveIndex(index)}
//       animate={{
//         x: isActive ? 0 : x,
//         y: isActive ? 0 : y,
//         scale: isActive ? 1 : 1,
//       }}
//       transition={{ type: "spring", stiffness: 100, damping: 15 }}
//       className={`absolute w-16 h-16 rounded-full border-2 flex items-center justify-center cursor-pointer bg-white shadow-md ${
//         isActive ? "z-10" : "z-0"
//       }`}
//     >
//       {industry.icon}
//     </motion.div>
//   );
// })}

//         </motion.div>
//       </div>
//     </div>
//   );
// }
