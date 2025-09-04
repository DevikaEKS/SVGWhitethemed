import React from "react";
import "./Banner.css";

// Simple cn function replacement
function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Simple Marquee component replacement
const Marquee = ({ children, pauseOnHover = false, vertical = false, reverse = false, className = "" }) => {
  return (
    <div 
      className={`marquee ${pauseOnHover ? 'pause-on-hover' : ''} ${vertical ? 'vertical' : ''} ${reverse ? 'reverse' : ''} ${className}`}
    >
      <div className="marquee-content">
        {children}
      </div>
    </div>
  );
};

const reviews = [
  {
    
    body: "Electcare's industrial solutions have revolutionized our manufacturing process. Highly recommended!",
    img: "https://avatar.vercel.sh/john",
    bgImage: "./1.png"
  },
  {
    
    body: "The cement industry expertise provided by Electcare helped us optimize our production by 35%.",
    img: "https://avatar.vercel.sh/sarah",
    bgImage: "./2.png"
  },
  {
    
    body: "Their chemical industry solutions are cutting-edge. We've seen a significant improvement in efficiency.",
    img: "https://avatar.vercel.sh/michael",
    bgImage: "./3.png"
  },
  {
    
    body: "The textile industry solutions provided by Electcare have transformed our production line.",
    img: "https://avatar.vercel.sh/emma",
    bgImage: "./4.png"
  },
  {
   
    body: "We've been using Electcare's paper industry solutions for years and couldn't be happier with the results.",
    img: "https://avatar.vercel.sh/david",
    bgImage: "./5.png"
  },
  {
 
    body: "The beverage industry expertise from Electcare helped us streamline our operations and reduce costs.",
    img: "https://avatar.vercel.sh/lisa",
    bgImage: "./6.png"
  },
  {
 
    body: "The beverage industry expertise from Electcare helped us streamline our operations and reduce costs.",
    img: "https://avatar.vercel.sh/lisa",
    bgImage: "./7.png"
  },
  {
 
    body: "The beverage industry expertise from Electcare helped us streamline our operations and reduce costs.",
    img: "https://avatar.vercel.sh/lisa",
    bgImage: "./8.png"
  },
  {
 
    body: "The beverage industry expertise from Electcare helped us streamline our operations and reduce costs.",
    img: "https://avatar.vercel.sh/lisa",
    bgImage: "./9.png"
  },
  {
 
    body: "The beverage industry expertise from Electcare helped us streamline our operations and reduce costs.",
    img: "https://avatar.vercel.sh/lisa",
    bgImage: "./10.png"
  },
  {
 
    body: "The beverage industry expertise from Electcare helped us streamline our operations and reduce costs.",
    img: "https://avatar.vercel.sh/lisa",
    bgImage: "./11.png"
  },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({ img, name, username, body, bgImage }) => {
  return (
    <figure
      className={cn(
        "review-card relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        "border-gray-300 bg-white hover:bg-gray-50"
      )}
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black opacity-30 z-0"></div>
      <div className="relative z-10">
        <div className="flex flex-row items-center gap-2 h-25">
        </div>
       
      </div>
    </figure>
  );
};

const MarqueeDemoVertical = () => {
  return (
    <div className="relative flex h-[500px] w-full flex-row items-center justify-center overflow-hidden">
      <Marquee pauseOnHover vertical className="marquee-vertical mx-2">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover vertical className="marquee-vertical mx-2">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-white"></div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-white"></div>
    </div>
  );
};

const Banner = () => {
  return (
    <div className="banner-container">
      {/* Animated background icons */}
      <div className="settings-icons-bg">
        <div className="icon icon-1">
          <i className="fas fa-cog"></i>
        </div>
        <div className="icon icon-2">
          <i className="fas fa-cog"></i>
        </div>
        <div className="icon icon-3">
          <i className="fas fa-cog"></i>
        </div>
        <div className="icon icon-4">
          <i className="fas fa-cog"></i>
        </div>
        {/* <div className="icon icon-5">
          <i className="fas fa-cog"></i>
        </div>
        <div className="icon icon-6">
          <i className="fas fa-cog"></i>
        </div>
        <div className="icon icon-7">
          <i className="fas fa-cog"></i>
        </div>
        <div className="icon icon-8">
          <i className="fas fa-cog"></i>
        </div> */}
      </div>
      
      {/* Content */}
      <div className="banner-content">
        <div className="banner-text">
          <h1>Electcare Industries</h1>
          <h2>Power Your Future</h2>
          <p>
            With over 20 years of experience, Electcare provides cutting-edge 
            solutions for various industries including cement, sugar, beverages, 
            chemicals, paper, and textiles. 
          </p>
          
          <button className="cta-button">Explore </button>
        </div>
        
        <div className="banner-reviews">
          <MarqueeDemoVertical />
        </div>
      </div>
    </div>
  );
};

export default Banner;