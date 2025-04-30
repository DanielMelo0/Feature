import React from "react";

import CategoryNav from "../components/CategoryNav";
import MainSlider from "../components/MainSlider";

//Images
import PromoImg1 from "../img/promo_img1.png";
import PromoImg2 from "../img/promo_img2.png";

const Hero = () => {
  return (
    <section className="mb-[30px] pt-36 lg:pt-0">
      <div className="container mx-auto">
        <div className="flex flex-col gap-y-[30px] xl:flex-row xl:gap-x-[30px]">
          {/* SideBar */}
          <div>
            <CategoryNav />
          </div>
          {/* Main SideBar */}
          <div className="w-full max-w-lg lg:max-w-[734px] mx-auto">
            <MainSlider />
          </div>
          {/* Promos  */}
          <div className="flex flex-col gap-y-[30px] w-full  max-w-lg mx-auto h-[500px] ">
            {/* Promo 1 */}
            <div className="grad flex-1 h-[250px] rounded-[8px] overflow-hidden relative p-6">
              {/* Text */}
              <div className="flex flex-col max-w-[144px] h-full justify-center">
                <div className="text-[20px] uppercase font-semibold leading-tight mb-4">
                  Descontos de 35% em cameras dslr
                </div>
                <a
                  href="./Cart.js"
                  className="hover:scale-95 transition-all uppercase text-accent font-semibold"
                >
                  Saiba Mais
                </a>
              </div>
              {/*img*/}
              <img
                src={PromoImg1}
                alt="Camera"
                className="hover:scale-90 transition-all absolute z-20 -top-4 -right-4"
              />
            </div>
            {/* Promo 2 */}
            <div className="grad flex-1 h-[250px] rounded-[8px] overflow-hidden relative p-6">
              {/* Text */}
              <div className="flex flex-col max-w-[144px] h-full justify-center">
                <div className="text-[20px] uppercase font-semibold leading-tight mb-4">
                  Descontos de 35% em cameras mirrorless
                </div>
                <a
                  href="./Benefits.js"
                  className="hover:scale-95 transition-all uppercase text-accent font-semibold"
                >
                  Saiba Mais
                </a>
              </div>
              {/*img*/}
              <img
                src={PromoImg2}
                alt="Camera"
                className="hover:scale-90 transition-all absolute z-20 top-4 -right-6"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
