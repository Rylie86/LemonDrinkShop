import React, { useState } from "react";
import Drinks from "../data/Data";



const Drink = () => {
  const [category, setCategory] = useState("All");
  const typeofDrink =
  category == "All" ? Drinks : Drinks.filter((d) => d.category === category);

  const [rank, setRank] = useState();
  
  return (
    <div className='w-full h-auto pb-10 bg-pink-100 relative'>
      <div className='w-[95%] h-auto pb-20 m-auto bg-pink-200 pt-10 '>
        {/* button menu bar */}
        <div className='flex gap-10 md:gap-5 max-sm:grid max-sm:grid-cols-2 justify-center text-xl font-bold text-pink-500  '>
          <button
            className='border-none cursor-pointer px-7 py-2 bg-white rounded-lg hover:bg-pink-500 hover:text-white hover:underline ease-in'
            onClick={() => setCategory("All")}
          >
            All
          </button>
          <button
            className='border-none cursor-pointer px-7 py-2 bg-white rounded-lg hover:bg-pink-500 hover:text-white hover:underline ease-in'
            onClick={() => setCategory("Smoothie")}
          >
            Smoothie
          </button>
          <button
            className='border-none cursor-pointer px-7 py-2 bg-white rounded-lg hover:bg-pink-500 hover:text-white hover:underline ease-in'
            onClick={() => setCategory("Soda")}
          >
            Soda
          </button>

          <button
            className='border-none cursor-pointer px-7 py-2 bg-white rounded-lg hover:bg-pink-500 hover:text-white hover:underline ease-in'
            onClick={() => setCategory("Matcha")}
          >
            Matcha
          </button>
          <button
            className='border-none cursor-pointer px-7 py-2 bg-white rounded-lg hover:bg-pink-500 hover:text-white hover:underline ease-in'
            onClick={() => setCategory("Coffee")}
          >
            Coffee
          </button>
          <button
            className='border-none cursor-pointer px-7 py-2 bg-white rounded-lg hover:bg-pink-500 hover:text-white hover:underline ease-in'
            onClick={() => setCategory("Hot Coffee")}
          >
            Hot
          </button>
        </div>
        {/* Cards */}
        <div className='w-[80%] grid lg:grid-cols-4 grid-rows-2 md:grid-cols-2 gap-4 pt-10 m-auto'>
          {typeofDrink.map((d) => (
            <div
              key={d.id}
              className='bg-white h-80 rounded-xl shadow-lg transition transform hover:scale-105 duration-300 cursor-pointer relative'
            >
              {/* Rank */}
              <img
                src={d.image}
                alt=''
                className='w-32 h-32 m-auto object-cover rounded-lg'
              />
              {d.rank && (
                <div className='border-none bg-pink-500 p-1 px-4 rounded-lg flex justify-center items-center absolute top-2 left-3 text-white font-[Poppins]'>
                  {d.rank}
                </div>
              )}
              <h2 className='text-xl font-semibold text-center mt-3 line-clamp-1'>
                {d.title}
              </h2>
              <p className='text-gray-400 text-sm text-center mt-2 line-clamp-2'>
                {d.description}
              </p>
              <p className='text-pink-500 font-bold text-center mt-2'>
                ${d.price}
              </p>
              <div className='flex justify-center mt-4'></div>

             <button className='px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 max-sm:ml-25 lg:ml-15 md:ml-25'>
                 
                  Shop now
                </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Drink;
