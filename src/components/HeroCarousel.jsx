import { useState, useEffect } from "react";

import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";

function HeroCarousel() {

  const images = [
    hero1,
    hero2,
    hero3
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {

      setCurrent(
        (prev) => (prev + 1) % images.length
      );

    }, 4000);

    return () => clearInterval(timer);

  }, []);

  return (
    <div className="relative">

      <img
        src={images[current]}
        alt="banner"
        className="w-full h-[600px] object-cover"
      />

      <div className="absolute bottom-0 w-full h-48 bg-gradient-to-t from-[#eaeded] to-transparent"></div>

    </div>
  );
}

export default HeroCarousel;