import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css/autoplay";
import "swiper/css";
import RoseberrySoda from "../assets/RoseberrySoda.png";
import BlueberrySoda from "../assets/BlueberrySoda.png";
import Blueberry from "../assets/Blueberry.png";
import Roseberry from "../assets/Roseberry.png";
import PassionSoda from "../assets/PassionSoda.png";
import StrawberrySm from "../assets/StrawberrySm.png";
import BlueSm from "../assets/BlueSm.png";
import BananaSm from "../assets/BananaSm.png";
import PeachSm from "../assets/PeachSm.png";
import KiwiSm from "../assets/KiwiSm.png";

const DrinkSwiper = () => {
  return (
    <Swiper  spaceBetween={20}
  slidesPerView={1}
  autoplay={{
  delay: 2000, // 2 seconds 
  disableOnInteraction: true,
  }}
  speed={1000} // animation speed (1s smooth)
  loop={true}
  modules={[Autoplay]}
  className='bg-pink-100 '
    >
      <SwiperSlide>
        {/* Computer */}
        <div className='bg-blue-100 w-[95%] h-150  justify-center items-center m-auto text-white text-xl font-bold overflow-hidden px-10 hidden lg:flex'>
          {/* Big Background text*/}
          <h1 className='absolute text-[10rem] font-bold text-white opacity-100 select-none'>
            SummerDrink
          </h1>
          {/* Drink */}
          <div className='relative flex items-center z-10   w-[80%] '>
            <div className='relative ml-10'>
              <img
                src={PassionSoda}
                alt='Passion Soda'
                className='relative px-3 h-auto mr-10 w-60'
              />
            </div>
            <div className='relative  ml-[-15%] '>
              <img
                src={BlueberrySoda}
                alt='Blueberry Soda'
                className='w-100 h-auto z-30 relative mr-20'
              />
            </div>
            <div className='relative ml-[-30%] '>
              <img
                src={RoseberrySoda}
                alt='Roseberry Soda'
                className='w-[320px] h-auto ml-10 z-20 '
              />
            </div>
          </div>
          {/* Fruits */}
          <img
            src={Blueberry}
            alt='Blueberry'
            className='absolute bottom-10 left-155 w-30 h-auto'
          />
          {/* Text Description */}
          <div
            className='absolute left-20 top-30 '
            style={{ fontFamily: "Delius, cursive" }}
          >
            <h1 className=' text-yellow-500 text-4xl  '>Fresh & Good</h1>
          </div>
          <div className='absolute right-10 bottom-15  flex justify-between items-center w-[30%]  '>
            <p className='text-gray-400 flex flex-col justify-start  h-auto '>
              <span
                className='text-blue-500 text-3xl'
                style={{ fontFamily: "Delius, cursive" }}
              >
                Fresh Soda, Fresh Mood
              </span>
              Cold, bubbly soda with fresh fruity flavors. Perfect for cooling
              down on hot summer days. Enjoy a refreshing sip anytime.
            </p>
          </div>
        </div>
        {/* Tablet and ipad */}
        <div className='bg-blue-100 w-[95%] h-150  justify-center items-center m-auto text-white text-xl font-bold overflow-hidden px-5 hidden md:flex lg:hidden '>
          {/* Big Background text*/}
          <h1 className='absolute text-[6rem] font-bold text-white opacity-100 select-none '>
            SummerDrink
          </h1>
          {/* Drink */}
          <div className='relative flex items-center z-10 w-[80%] bottom-10'>
            <div className='relative ml-1'>
              <img
                src={PassionSoda}
                alt='Passion Soda'
                className='relative px-3 h-auto mr-9 w-60'
              />
            </div>
            <div className='relative  ml-[-15%] '>
              <img
                src={BlueberrySoda}
                alt='Blueberry Soda'
                className='w-100 h-auto z-30 relative mr-5'
              />
            </div>
            <div className='relative ml-[-30%] '>
              <img
                src={RoseberrySoda}
                alt='Roseberry Soda'
                className='w-[320px] h-auto ml-10 z-20 '
              />
            </div>
          </div>
          {/* Fruits */}
          <img
            src={Blueberry}
            alt='Blueberry'
            className='absolute bottom-30 left-120 w-25 h-auto'
          />

          <div
            className='absolute left-10 top-20 '
            style={{ fontFamily: "Delius, cursive" }}
          >
            <h1 className=' text-yellow-500 text-4xl '>Fresh & Good</h1>
          </div>
          <div className='absolute right-5 bottom-3 flex justify-between items-center w-[30%]   '>
            <p className='text-gray-400 flex flex-col justify-end h-auto '>
              <span
                className='text-blue-500 text-xl'
                style={{ fontFamily: "Delius, cursive" }}
              >
                Fresh Soda, Fresh Mood
              </span>
              Cold, bubbly soda with fresh fruity flavors. Perfect for cooling
              down on hot summer days.
            </p>
          </div>
        </div>
        {/* Mobile */ }
        <div className='bg-blue-100 w-[95%] h-150  justify-center items-center m-auto text-white text-xl font-bold overflow-hidden px-5 hidden max-sm:flex md:hidden lg:hidden '>
          {/* Big Background text*/}
          <h1 className='absolute text-[3rem] font-bold text-white opacity-100 select-none '>
            SummerDrink
          </h1>
          {/* Drink */}
          <div className='relative flex items-center z-10 w-[90%] '>
            <div className='relative ml-1'>
              <img
                src={PassionSoda}
                alt='Passion Soda'
                className='relative px-3 h-auto mr-9 w-60'
              />
            </div>
            <div className='relative  ml-[-15%] '>
              <img
                src={BlueberrySoda}
                alt='Blueberry Soda'
                className='w-100 h-auto z-30 relative mr-5'
              />
            </div>
            <div className='relative ml-[-30%] '>
              <img
                src={RoseberrySoda}
                alt='Roseberry Soda'
                className='w-[320px] h-auto ml-10 z-20 '
              />
            </div>
          </div>
          {/* Fruits */}
          <img
            src={Blueberry}
            alt='Blueberry'
            className='absolute bottom-40 left-57 w-15 h-auto'
          />

          <div
            className='absolute left-10 top-20 '
            style={{ fontFamily: "Delius, cursive" }}
          >
            <h1 className=' text-yellow-500 text-4xl '>Fresh & Good</h1>
          </div>
          <div className='absolute right-5 bottom-10 flex justify-between items-center w-[90%] '>
            <p className='text-gray-400 flex flex-col justify-end h-auto '>
              <span
                className='text-blue-500 text-2xl ml-5'
                style={{ fontFamily: "Delius, cursive" }}
              >
                Fresh Soda, Fresh Mood
              </span>
              Cold, bubbly soda with fresh fruity flavors. Perfect for cooling
              down on hot summer days.
            </p>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        {/* computer */}
        <div className='bg-pink-200 w-[95%] h-150 flex justify-center items-center m-auto text-white text-3xl font-bold px-5 lg:flex max-sm:hidden md:hidden'>
          {/* Drink */}
          <div className=' w-150 h-150 right-0 grid px-5 ml-[50%] grid-rows-3 relative '>
            <div className=' relative w-70 flex items-center justify-center ml-35'>
              <img src={BananaSm} alt='' className='mt-25 z-20' />
            </div>
            <div className=' relative flex '>
              <div className='w-[50%] relative z-10 bottom-10'>
                <img src={BlueSm} alt='' className='relative z-10 mt-5 ml-2' />
              </div>
              <div className=' w-[45%] relative z-20 '>
                <img src={KiwiSm} alt='' className='relative z-20 bottom-5' />
              </div>
            </div>
            <div className=' relative w-70 flex items-center justify-center ml-30 '>
              <img
                src={PeachSm}
                alt=''
                className='relative bottom-15 px-[-4rem] z-20'
              />
            </div>
          </div>
          {/* description */}
          <div className='absolute left-[30%] top-3 uppercase text-6xl text-whitefont-bold drop-shadow-[0_0_20px_rgba(255,110,199,0.9)] '>
            Summer Vibe
          </div>
          <div
            className='absolute right-12 mt-[25%] text-xl'
            style={{ fontFamily: "Delius, Pacifico, cursive" }}
          >
            Calories: 74 <br />
            Sugar: 12.7g <br />
            Carbohydrate: 19.5g
          </div>
          <div className='absolute left-0 h-[70%] border-2 border-pink-300 bg-pink-200 w-[40%] ml-30 mt-10 rounded-lg flex items-center justify-center '>
            <div className='absolute left-0 w-full h-auto top-10 z-10 '>
              <span
                className='text-pink-600 text-3xl uppercase flex justify-center items-center'
                style={{ fontFamily: "Delius, cursive" }}
              >
                Fresh Fruit Smoothies
              </span>
              <p className='text-gray-400 mt-5 text-xl w-[90%] mx-auto text-center'>
                Blended with fresh fruits and natural ingredients, our smoothies
                deliver a rich, creamy, and refreshing taste in every sip. Made
                with love and vibrant flavors, each smoothie brings the perfect
                balance of sweetness, freshness, and feel-good energy.
              </p>
              <button className='border-none p-4 ml-40 mt-5 uppercase  bg-white text-pink-400 cursor-pointer text-xl rounded-lg hover:text-white hover:bg-pink-400'>
                New Smoothies
              </button>
            </div>
          </div>
        </div>
        {/* ipad and tablet */}
        <div className='bg-pink-200 w-[95%] h-150 flex justify-center items-center m-auto text-white text-3xl font-bold px-5 md:flex max-sm:hidden lg:hidden'>
          {/* Drink */}
          <div className=' w-150 h-150 right-0 grid ml-[50%] grid-rows-3 relative '>
            <div className=' relative w-50 flex items-center justify-center ml-30'>
              <img src={BananaSm} alt='' className='mt-80 z-20' />
            </div>
            <div className=' relative flex '>
              <div className='w-[50%] relative z-10 bottom-10'>
                <img
                  src={BlueSm}
                  alt=''
                  className='relative z-10 top-30 ml-10'
                />
              </div>
              <div className=' w-[45%] relative z-20 '>
                <img
                  src={KiwiSm}
                  alt=''
                  className='relative z-20 top-20 ml-10'
                />
              </div>
            </div>
            <div className=' relative w-50 flex items-center justify-center ml-30 '>
              <img
                src={PeachSm}
                alt=''
                className='relative bottom-10 px-[-4rem] z-20'
              />
            </div>
          </div>
          {/* description */}
          <div className='absolute left-[30%] top-3 uppercase text-6xl text-whitefont-bold drop-shadow-[0_0_20px_rgba(255,110,199,0.9)] '>
            Summer Vibe
          </div>
          <div
            className='absolute right-12 top-25 text-xl'
            style={{ fontFamily: "Delius, Pacifico, cursive" }}
          >
            Calories: 74 <br />
            Sugar: 12.7g <br />
            Carbohydrate: 19.5g
          </div>
          <div className='absolute left-0 h-[70%] border-2 border-pink-300 bg-pink-200 w-[50%] ml-10 mt-10 rounded-lg flex items-center justify-center '>
            <div className='absolute left-0 w-full h-auto top-10 z-10 '>
              <span
                className='text-pink-600 text-2xl uppercase flex justify-center items-center'
                style={{ fontFamily: "Delius, cursive" }}
              >
                Fresh Fruit Smoothies
              </span>
              <p className='text-gray-400 mt-5 text-xl w-[90%] mx-auto text-center'>
                Blended with fresh fruits and natural ingredients, our smoothies
                deliver a rich, creamy, and refreshing taste in every sip. Made
                with love and vibrant flavors, each smoothie brings the perfect
                balance of sweetness, freshness, and feel-good energy.
              </p>
              <button className='border-none p-4 ml-25 mt-5 uppercase  bg-white text-pink-400 cursor-pointer text-xl rounded-lg hover:text-white hover:bg-pink-400'>
                New Smoothies
              </button>
            </div>
          </div>
        </div>
        {/* Mobile */}
        <div className='bg-pink-200 w-[95%] h-150 flex justify-center items-center m-auto text-white text-3xl font-bold px-2 md:hidden max-sm:flex lg:hidden'>
          {/* Drink */}
          <div className=' w-150 h-150 right-85 gap-20 grid ml-[50%] grid-cols-4 relative bottom-30 '>
            <div className=' relative w-42 mt-1 flex items-center justify-center ml-40'>
              <img src={BananaSm} alt='' className='  z-20' />
            </div>
            <div className=' relative w-40 mt-2 flex items-center justify-center ml-40'>
              <img src={BlueSm} alt='' className=' z-20' />
            </div>
            <div className=' relative w-42  flex items-center justify-center ml-40'>
              <img src={PeachSm} alt='' className=' z-20' />
            </div>
            <div className=' relative w-36 mt-4 mr-2 flex items-center justify-center ml-40'>
              <img src={KiwiSm} alt='' className='z-20' />
            </div>
          </div>
          {/* description */}
          <div className='absolute left-[10%] top-12 uppercase text-5xl text-whitefont-bold drop-shadow-[0_0_20px_rgba(255,110,199,0.9)] '>
            Summer Vibe
          </div>

          <div className='absolute right-5 h-[60%] mt-50 border-2 border-pink-300 bg-pink-200 w-[90%] ml-10  rounded-lg flex items-center justify-center '>
            <div className='absolute left-0 w-full h-auto top-5 z-10 '>
              <span
                className='text-pink-600 text-xl uppercase flex justify-center items-center'
                style={{ fontFamily: "Delius, cursive" }}
              >
                Fresh Fruit Smoothies
              </span>
              <p className='text-gray-400 text-xl w-[90%] mx-auto  '>
                Blended with fresh fruits and natural ingredients, our smoothies
                deliver a rich, creamy, and refreshing taste in every sip. Made
                with love and vibrant flavors, each smoothie brings the perfect
                balance of sweetness, freshness, and feel-good energy.
              </p>
              <button className='border-none p-3 ml-25 mt-3 uppercase bg-white text-pink-400 cursor-pointer text-xl rounded-lg hover:text-white hover:bg-pink-400'>
                New Smoothies
              </button>
            </div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default DrinkSwiper;
