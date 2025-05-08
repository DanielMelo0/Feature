import React from "react";
// Import Swiper React Components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper Styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "../slider.css";

// Import Required Modules
import { Pagination } from "swiper";

// Images
import CameraImg from "../img/camera.png";

const sliderData = [
  {
    img: CameraImg,
    pretitle: "Oferta Especial",
    titlePart1: "Descontos de 20%",
    titlePart2: "Na sua",
    titlePart3: "Primeira Compra",
    btnText: "Compre Agora",
  },
  {
    img: CameraImg,
    pretitle: "Oferta Especial",
    titlePart1: "Descontos de 20%",
    titlePart2: "Na sua",
    titlePart3: "Primeira Compra",
    btnText: "Saiba Mais",
  },
  {
    img: CameraImg,
    pretitle: "Oferta Especial",
    titlePart1: "Descontos de 20%",
    titlePart2: "Na sua",
    titlePart3: "Primeira Compra",
    btnText: "Compre Agora",
  },
];

const MainSlider = () => {
  return (
    <Swiper
      modules={[Pagination]}
      loop={true}
      pagination={{
        clickable: true,
      }}
      className="mainSlider h-full bg-primary xl:bg-mainSlider xl:bg-no-repeat max-w-lg lg:max-w-none rounded-[8px] overflow-hidden drop-shadow-2xl"
    >
      <>
        {sliderData.map((slide, index) => {
          return (
            <SwiperSlide key={index}>
              <div className="flex flex-col lg:flex-row h-full p-[20px] md:p-[60px]:">
                {/* Text Here */}
                <div className="w-full lg:flex-1">
                  <div className="uppercase mb-1 text-center lg:text-left">
                    {slide.pretitle}
                  </div>
                  <div className="text-3xl md:text-[46px] font-semibold uppercase leading-none text-center lg:text-left mb-8 xl:mb-20">
                    {slide.titlePart1} <br />
                    {slide.titlePart2} <br />
                    {slide.titlePart3}
                  </div>
                  <button className="btn btn-accent mx-auto lg:mx-0">
                    {slide.btnText}
                  </button>
                </div>
                {/* Image Here */}
                <div className="flex-1">
                  <img
                    className="xl:absolute xl:-right-16 xl:-bottom-12"
                    src={slide.img}
                    alt=""
                  />
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </>
    </Swiper>
  );
};
export default MainSlider;
