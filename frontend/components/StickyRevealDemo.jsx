import React from "react";
import { ServicesScroll } from "./sticky-scroll-reveal.jsx";
const content = [
    {
        title: "Engineering Designer & Consulting",
        description:[
            "We provide professional servicing to keep your equipment in peak condition. Regular servicing not only improves efficiency but also helps detect potential issues before they escalate into major problems. Our expert team ensures that your systems function smoothly,reducing downtime and maximizing productivity.","With scheduled check-ups and preventive care, we extend the lifespan of your machinery while optimizing performance. Whether it’s routine inspections or detailed tune-ups, our servicing solutions are designed to keep your operations running without interruptions."
        ],
        content: (
            <div className="flex h-full w-full items-center justify-center text-black">
                <img
                    src="/1.png"
                    style={{ width: "100%", height: "100%" }}
                    className="h-full w-full object-cover"
                    alt="linear board demo" />
            </div>
        ),
    },
    {
        title: "Genuine Spares Supply",
        description:[
            "We provide only genuine and high-quality spare parts that match your equipment’s specifications. Using authentic spares ensures the safety, reliability, and long-lasting performance of your machinery","Our spares supply service guarantees the timely availability of critical parts, reducing downtime during repairs or replacements. With us, you can be confident that your systems will continue to perform optimally"],
        content: (
            <div className="flex h-full w-full items-center justify-center text-white">
                <img
                    src="/2.png"
                    style={{ width: "100%", height: "100%" }}
                    className="h-full w-full object-cover"
                    alt="linear board demo" />
            </div>
        ),
    },
    {
        title: "Online Support",
        description:[
            "With our online support, help is just a click away. We provide remote troubleshooting and expert guidance to resolve issues quickly, reducing the need for physical visits.","This service saves time, minimizes downtime, and offers instant solutions for common technical problems. Our remote experts ensure that your team gets the support they need,anytime and anywhere."],
        content: (
            <div className="flex h-full w-full items-center justify-center text-white">
                <img
                    src="/3.png"
                    style={{ width: "100%", height: "100%" }}
                    className="h-full w-full object-cover"
                    alt="linear board demo" />
            </div>
        ),
    },
    {
        title: "Retrofitting Solutions",
        description:[
            "We specialize in retrofitting solutions that modernize your existing systems. By upgrading outdated machinery with advanced components, we help improve efficiency and performance without requiring complete replacement.","Retrofitting not only saves costs but also extends the usable life of your equipment. It’s a sustainable and smart approach to keep your systems up to date with the latest technology."],
        content: (
            <div className="flex h-full w-full items-center justify-center text-white">
                <img
                    src="/4.png"
                    style={{ width: "100%", height: "100%" }}
                    className="h-full w-full object-cover"
                    alt="linear board demo" />
            </div>
        ),
    },
    {
        title: "Maintenance Support",
        description:[
            "Our maintenance support covers everything from routine care to emergency response. With dedicated teams, we ensure that your equipment receives timely attention to prevent breakdowns and optimize performance.","We focus on both preventive and corrective maintenance, giving you the flexibility to manage unexpected issues while maintaining consistent operations. Our support helps you achieve higher productivity with fewer interruptions."],
        content: (
            <div className="flex h-full w-full items-center justify-center text-white">
                <img
                    src="/5.png"
                    style={{ width: "100%", height: "100%" }}
                    className="h-full w-full object-cover"
                    alt="analytics dashboard" />
            </div>
        ),
    },
    {
        title: "On-Site Support",
        description:[
            "Our on-site support services bring technical expertise directly to your location. Whether it’s troubleshooting, repairs, or optimization, our specialists provide hands-on assistance tailored to your needs.","This service helps reduce downtime and ensures quick problem resolution without the delays of equipment transport. With our team available on-site, you get practical solutions right where you need them."],
        content: (
            <div className="flex h-full w-full items-center justify-center text-white">
                <img
                    src="/6.png"
                    style={{ width: "100%", height: "100%" }}
                    className="h-full w-full object-cover"
                    alt="cloud solutions" />
            </div>
        ),
    },
    {
        title: "Erection Support",
        description:[
            "Proper installation is key to safe and efficient operations, and that’s where our erection support comes in. We handle the entire process of equipment erection with precision and care, ensuring correct alignment and setup.","Our team follows industry best practices to guarantee safety and compliance during installation. From start to finish, we make sure your systems are installed correctly to deliver maximum performance."],
        content: (
            <div className="flex h-full w-full items-center justify-center text-white">
                <img
                    src="/7.png"
                    style={{ width: "100%", height: "100%" }}
                    className="h-full w-full object-cover"
                    alt="cloud solutions" />
            </div>
        ),
    },
   
    {
        title: "Annual Maintenance Charges (AMC)",
        description:[
            "Our AMC packages provide you with planned maintenance on a yearly basis at a predictable cost. With regular visits and inspections, we help reduce the risk of breakdowns and improve system performance.","Customers benefit from priority support, cost savings, and peace of mind knowing their equipment is being looked after. AMC is a cost-effective way to ensure uninterrupted operations throughout the year."],
        content: (
            <div className="flex h-full w-full items-center justify-center text-white">
                <img
                    src="/9.png"
                    style={{ width: "100%", height: "100%" }}
                    className="h-full w-full object-cover"
                    alt="cloud solutions" />
            </div>
        ),
    },
    {
        title: "Comprehensive Maintenance Contract Support (CMC)",
        description:[
            "Our CMC offers complete coverage for all your equipment needs, going beyond AMC. This includes routine servicing, repair work, and even replacement of parts when required.",
            "With CMC, you enjoy hassle-free operations as everything from labor to spares is taken care of under one agreement. It’s an all-in-one solution for those who want total reliability without unexpected expenses."],
        content: (
            <div className="flex h-full w-full items-center justify-center text-white">
                <img
                    src="/10.png"
                    style={{ width: "100%", height: "100%" }}
                    className="h-full w-full object-cover"
                    alt="cloud solutions" />
            </div>
        ),
    },
    {
        title: "Repairing",
        description:[
            "Breakdowns can affect productivity, which is why our repair service is focused on quick response and precision. Our skilled technicians diagnose faults accurately and resolve them with the right tools and expertise to restore your systems effectively.","From minor repairs to complex issues, we ensure minimal downtime and reliable performance. Our goal is to provide lasting solutions that maintain the safety efficiency, and durability of your equipment."],
        content: (
            <div className="flex h-full w-full items-center justify-center text-orange">
                <img
                    src="/11.png"
                    style={{ width: "100%", height: "100%" }}
                    className="h-full w-full object-cover"
                    alt="cloud solutions" />
            </div>
        ),
    },
    {
        title: "Servicing",
        description:[
            "We provide professional servicing to keep your equipment in peak condition. Regular servicing not only improves efficiency but also helps detect potential issues before they escalate into major problems. Our expert team ensures that your systems function smoothly,reducing downtime and maximizing productivity","With scheduled check-ups and preventive care, we extend the lifespan of your machinery while optimizing performance. Whether it’s routine inspections or detailed tune-ups, ourservicing solutions are designed to keep your operations running without interruptions."],
        content: (
            <div className="flex h-full w-full items-center justify-center text-white">
                <img
                    src="/12.png"
                    style={{ width: "100%", height: "100%" }}
                    className="h-full w-full object-cover"
                    alt="cloud solutions" />
            </div>
        ),
    },
    
];
export function Services() {
    return (
        <div className="w-full ">
            <ServicesScroll content={content} />
        </div>
    );
}




