import React from "react";
import Cute from "../assets/Cute.png";
import IceSmoothie from "../assets/IceSmoothie.png";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import IceDrink from "../assets/IceDrink.png"
import IceMatcha from "../assets/IceMatcha.png"
import { useNavigate } from "react-router-dom";
import Drink from "./Drink";
import Drinks from "../data/Data";

const TopCategories = () => {
  const navigate = useNavigate();
  return (
    // computer and tablet
    <div className='w-[95%] bg-white h-120 m-auto relative max-sm:h-300'>
      {/* image on title */}
      <div className='w-20 relative  flex justify-center items-center ml-[45%]'>
        <img src={Cute} alt='' className=' h-auto z-10 px-3' />
      </div>

      {/* title */}
      <div
        className='flex z-10 relative bottom-4  justify-center text-3xl font-semibold text-black'
        style={{ fontFamily: "Delius, cursive" }}
      >
        Top Categories
      </div>
      {/* card for drink */}
      <div className=' flex  w-200 h-[70%] m-auto mt-7 lg:gap-5 relative md:gap-2 max-sm:hidden'>
        <div className='bg-pink-300 w-[32%] h-[90%] mt-[4%] relative rounded-xl'>
          <div className='w-25 h-25 border-0 rounded-[100%] ml-20 bg-pink-400 absolute z-10 bottom-60 shadow-pink-400 shadow-lg'>
            <img
              src={IceSmoothie}
              alt=''
              className='relative z-10 bottom-16 mr-3'
            />
          </div>
          <div className='w-full  h-45 mt-20'>
            {/* title */}
            <span className='text-2xl font-semibold font-[Nunito] text-white flex  justify-center '>
              Ice Smoothie
            </span>
            {/* subtitle */}
            <span className='flex justify-center text-4xl text-white relative bottom-2'>
              <HiOutlineDotsHorizontal />
            </span>
            <p className='mx-auto w-60 z-10 line-clamp-4  text-center absolute bottom-20'>
              Cool, creamy ice smoothies with fresh fruit flavors. Refreshing,
              sweet, and perfect for hot summer days.
            </p>
            <button className='p-2 bg-white bottom-5 text-b left-18 absolute rounded-lg font-bold text-pink-600 hover:bg-pink-400 hover:text-white'  onClick={() => navigate("/drink" , { state: { category: "Smoothie" }})}>
              Check now
            </button>
          </div>
        </div>
        <div className='bg-blue-200 w-[32%] h-[90%] mt-[4%] relative rounded-xl'>
          <div className='w-25 h-25 border-0 rounded-[100%] ml-20 bg-blue-300 absolute z-10 bottom-60 shadow-blue-400 shadow-lg'>
            <img
              src={IceDrink}
              alt=''
              className='relative z-10 bottom-16 mr-3 '
            />
          </div>
          <div className='w-full  h-45 mt-20'>
            {/* title */}
            <span className='text-2xl font-semibold font-[Nunito] text-white flex  justify-center '>
              Ice Drink
            </span>
            {/* subtitle */}
            <span className='flex justify-center text-4xl text-white relative bottom-2'>
              <HiOutlineDotsHorizontal />
            </span>
            <p className='mx-auto w-60 z-10 line-clamp-4  text-center absolute bottom-20'>
            Fresh, icy drinks blended for a cool and tasty refreshment.
            Perfect for hot days and sweet moments anytime.
            </p>
            <button className='p-2 bg-white bottom-5 text-b left-18 absolute rounded-lg font-bold text-blue-500 hover:bg-blue-400 hover:text-white cursor-pointer' onClick={() => navigate("/drink", { state: { category: "Soda" } })}>
              Check now
            </button>
          </div>
        </div>
        <div className='bg-green-200 w-[32%] h-[90%] mt-[4%] relative rounded-xl'>
          <div className='w-25 h-25 border-0 rounded-[100%] ml-20 bg-green-300 absolute z-10 bottom-60 shadow-green-400 shadow-lg'>
            <img
              src={IceMatcha}
              alt=''
              className='relative z-10 bottom-5 mr-3'
            />
          </div>
          <div className='w-full  h-45 mt-20'>
            {/* title */}
            <span className='text-2xl font-semibold font-[Nunito] text-white flex  justify-center '>
              Ice Matcha
            </span>
            {/* subtitle */}
            <span className='flex justify-center text-4xl text-white relative bottom-2'>
              <HiOutlineDotsHorizontal />
            </span>
            <p className='mx-auto w-60 z-10 line-clamp-4  text-center absolute bottom-20'>
              Cool, creamy ice smoothies with fresh fruit flavors. Refreshing,
              sweet, and perfect for hot summer days.
            </p>
            <button className='p-2 bg-white bottom-5 text-b left-18 absolute rounded-lg font-bold text-green-600 hover:bg-green-400 hover:text-white' onClick={() => navigate("/drink", { state: { category: "Matcha" } })}>
              Check now
            </button>
          </div>
        </div>
        
        
      </div>

      {/* card for moblie */}
      <div className="w-full mt-8 px-4 grid md:hidden lg:hidden  gap-15 sm:grid-cols-1">
  {/* Card 1 */}
  <div className="bg-pink-300 rounded-xl p-4 flex flex-col items-center relative shadow-lg">
    <div className="w-24 h-24 rounded-full bg-pink-400 flex items-center justify-center shadow-pink-400 shadow-lg ">
      <img src={IceSmoothie} alt="" className="w-16 h-16 object-cover" />
    </div>
    <h3 className="text-2xl font-bold font-[Nunito] text-white mt-4 text-center">
      Ice Smoothie
    </h3>
    <HiOutlineDotsHorizontal className="text-4xl text-white my-2" />
    <p className="text-center text-white text-sm line-clamp-4 mt-2">
      Cool, creamy ice smoothies with fresh fruit flavors. Refreshing, sweet,
      and perfect for hot summer days.
    </p>
    <button className="mt-4 px-6 py-2 bg-white text-pink-600 font-bold rounded-lg hover:bg-pink-400 hover:text-white transition"  onClick={() => navigate("/drink" , { state: { category: "Smoothie" }})}>
      Check Now
    </button>
  </div>

  {/* Card 2 */}
  <div className="bg-blue-200 rounded-xl p-4 flex flex-col items-center relative shadow-lg">
    <div className="w-24 h-24 rounded-full bg-blue-300 flex items-center justify-center shadow-blue-400 shadow-lg -mt-12">
      <img src={IceDrink} alt="" className="w-16 h-16 object-cover" />
    </div>
    <h3 className="text-2xl font-bold font-[Nunito] text-white mt-4 text-center">
      Ice Drink
    </h3>
    <HiOutlineDotsHorizontal className="text-4xl text-white my-2" />
    <p className="text-center text-white text-sm line-clamp-4 mt-2">
      Fresh, icy drinks blended for a cool and tasty refreshment. Perfect
      for hot days and sweet moments anytime.
    </p>
    <button className="mt-4 px-6 py-2 bg-white text-blue-500 font-bold rounded-lg hover:bg-blue-400 hover:text-white transition"  onClick={() => navigate("/drink" , { state: { category: "Soda" }})}>
      Check Now
    </button>
  </div>

  {/* Card 3 */}
  <div className="bg-green-200 rounded-xl p-4 flex flex-col items-center relative shadow-lg">
    <div className="w-24 h-24 rounded-full bg-green-300 flex items-center justify-center shadow-green-400 shadow-lg -mt-12">
      <img src={IceMatcha} alt="" className="w-16 h-16 object-cover" />
    </div>
    <h3 className="text-2xl font-bold font-[Nunito] text-white mt-4 text-center">
      Ice Matcha
    </h3>
    <HiOutlineDotsHorizontal className="text-4xl text-white my-2" />
    <p className="text-center text-white text-sm line-clamp-4 mt-2">
      Cool, creamy ice matcha drinks with fresh flavors. Refreshing, sweet,
      and perfect for hot summer days.
    </p>
    <button className="mt-4 px-6 py-2 bg-white text-green-600 font-bold rounded-lg hover:bg-green-400 hover:text-white transition"  onClick={() => navigate("/drink" , { state: { category: "Matcha" }})}>
      Check Now
    </button>
  </div>
</div>
    </div>
  );
};

export default TopCategories;
