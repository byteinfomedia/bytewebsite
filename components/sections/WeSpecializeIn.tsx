"use client";

import { TypeAnimation } from "react-type-animation";

const specialties = [
  "Cloud Computing",
  "AI Automation",
  "DevOps", 
  "Digital Marketing", 
  "Cyber Security",
];

export function WeSpecializeIn() {
  return (
<section className="relative -mt-1 bg-[#F1F1F1] pb-10 pt-16 sm:pb-15 sm:pt-15"> 
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-[#0A0F1C] sm:text-4xl lg:text-4xl">
          We Are Specialized In{" "}
          <span className="text-[#FF6B2C]">
            <TypeAnimation
              sequence={specialties.flatMap((item) => [item, 1600, "", 200])}
              wrapper="span"
              speed={70}
              deletionSpeed={70}
              repeat={Infinity}
              cursor={true}
            />
          </span>
        </h2>
      </div>
    </section> 
  );
} 

