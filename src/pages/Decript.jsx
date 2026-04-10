import React from "react";
import Descript from "../assets/Descript.png";
import { useNavigate } from "react-router-dom";


const Decript = () => {
  const navigate = useNavigate();
  return (
    <div>
     
    <div className="w-[95%] bg-white m-auto">
      <div className=" w-11/12 mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Image */}
        <div className="w-full h-auto flex justify-center items-center">
          <img
            src={Descript}
            alt=""
            className="w-full max-w-xs sm:max-w-full h-auto object-cover"
          />
        </div>

        {/* Text Content */}
        <div className="w-full flex flex-col justify-center items-center p-4">
          {/* title */}
          <h1 className="text-pink-500 text-2xl font-bold text-center font-[Nunito]">
            Lemon Drink Shop
          </h1>
          {/* subtitle */}
          <h2 className="text-black font-bold text-xl sm:text-2xl text-center mt-2 font-[Poppins]">
            All Summer Drinks in One
          </h2>
          {/* description */}
          <p className="mt-2 text-center text-sm sm:text-base">
            Fresh smoothies, fruity sodas, and icy drinks all in one place. Cool,
            sweet, and refreshing perfect for hot summer days. Enjoy every sip
            with colorful flavors and summer vibes.
          </p>
          {/* button */}
          <button className="mt-6 px-6 py-2 bg-black text-white font-semibold rounded-xl hover:bg-pink-400 transition" onClick={() => navigate("/drink")}>
            Shop Now
          </button>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Decript;
