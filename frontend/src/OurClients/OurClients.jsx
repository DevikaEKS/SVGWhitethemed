import React from "react";
import { motion } from "framer-motion";
import client10 from "../assets/polycab.jpg";
import client2 from "../assets/ABB Logo.png";
import client4 from "../assets/Danfoss-Logo.png";
import client3 from "../assets/SiemensLogo.png";
import client5 from "../assets/omron-logo.png";
import client6 from "../assets/Weintek-LOGO.png";
import client7 from "../assets/Schneiders.png";
import client8 from "../assets/Eaton.png";
import client9 from "../assets/MitsubishiElectric.png";
import client1 from "../assets/Inovance.png";

const clients = [
  { src: client1, alt: "Inovance" },
  { src: client2, alt: "ABB" },
  { src: client3, alt: "Siemens" },
  { src: client4, alt: "Danfoss" },
  { src: client5, alt: "Omron" },
  { src: client6, alt: "Weintek" },
  { src: client7, alt: "Schneiders" },
  { src: client8, alt: "Eaton" },
  { src: client9, alt: "Mitsubishi" },
  { src: client10, alt: "Polycab" },
  
];

function MarqueeRow({ clients, direction = "left" }) {
  return (
    <div className="overflow-hidden w-full">
      <motion.div
  className="flex w-max gap-2"
  animate={{ x: direction === "left" ? ["0%", "-90%"] : ["-50%", "0%"] }}
  transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
>
  {[...clients, ...clients].map((client, index) => (
    <div
      key={index}
      className="flex items-center justify-center bg-white rounded-2xl shadow-md p-6 h-35 w-45 m-5"
    >
      <img
        src={client.src}
        alt={client.alt}
        className="max-h-full max-w-full object-contain"
      />
    </div>
  ))}
</motion.div>

    </div>
  );
}

function OurClients() {
  return (
    <div className="py-12 overflow-hidden">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-center py-12 text-[#fa6e43] tracking-tighter">
        Our Clients
      </h1>
     
      {/* Row 1 → Left to Right */}
      <MarqueeRow clients={clients.slice(0, 5)} direction="right" />

      {/* Row 2 → Right to Left */}
      <div className="mt-10">
        <MarqueeRow clients={clients.slice(5, 10)} direction="left" />
      </div>
    </div>
  );
}

export default OurClients;
