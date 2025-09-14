import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import serviceBG from "../assets/serviceBG.jpg";
import lapBG from "../assets/lapBG.jpg";

const Service = () => {
  return (
    <div>
      <Carousel
        infiniteLoop
        autoPlay
        showStatus={false}
        showArrows={false}
        showThumbs={false}
        interval={1000}
      >
        <div>
          <img src={serviceBG} alt="Item1" />
          <p className="legend">Full Stack</p>
        </div>
        <div>
          <img src={lapBG} alt="Item3" />
          <p className="legend">Peer-to-peer Support</p>
        </div>
      </Carousel>
    </div>
  );
};
export default Service;
