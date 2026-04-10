import React from "react";
import Shop from "../assets/Shop.jpg";
import Lemon from "../assets/Lemon.jpg"
import Drink from "../assets/Drink.jpg"
const About = () => {
  return (
    <div className='h-auto w-full  bg-pink-100 relative overflow-hidden'>
      <div className=' w-[95%] h-auto grid max-sm:grid-rows-2 lg:grid-cols-2 m-auto'>
        <div className=' text-xl text-center p-20 max-sm:p-0 max-sm:h-130'>
          <h1 className='text-5xl font-bold flex justify-center'> About Us</h1>
          Welcome to our Lemon Drink Shop where freshness meets flavor. We
          specialize in refreshing lemon drinks made with real lemons and
          high-quality ingredients. Every cup is crafted to bring you a cool,
          energizing experience, perfect for hot days and happy moments. From
          classic lemonade to fruity lemon smoothies, we create unique drinks
          that are both delicious and refreshing. Our goal is simple — serve
          fresh, fast, and flavorful lemon drinks that make every sip enjoyable.
          Whether you're relaxing with friends or cooling down from the heat,
          our lemon drinks are made to brighten your day.
        </div>
        <div className='object-cover flex justify-center md:h-100 md:w-200 lg:h-110 relative right-5 lg:mt-10 '>
          <img src={Shop} alt=''  />
        </div>
      </div>
      <div className="grid grid-cols-2 w-[95%] h-auto  bg-pink-200 m-auto  mt-10 justify-between  max-sm:gap-1">
        <div className=" lg:w-130 md:w-90 relative mt-10 mb-10 cursor-pointer m-auto lg:left-10 transform hover:scale-95 transition duration-500 ease-in-out">
          <img src={Lemon} alt="" className="border-0 rounded-lg"/>
        </div>
        <div className=" lg:w-130 md:w-90 relative  cursor-pointer lg:right-10 m-auto transform hover:scale-95 transition duration-500 ease-in-out">
          <img src={Drink} alt="" className="broder-0 rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default About;
