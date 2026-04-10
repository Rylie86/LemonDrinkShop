import React from "react";
import { useNavigate } from "react-router-dom";



const DrinkCard = ({ drink }) => {
  return (
    <div className=' h-80  flex flex-col items-center '>
   
      <div className=' lg:w-60 md:w-75 max-sm:w-80'>
        <div
          key={drink.id}
          className='bg-white  h-80 rounded-xl shadow-lg transition transform hover:scale-105 duration-300 cursor-pointer relative '
        >
          <img
            src={drink.image}
            alt={drink.title}
            className='w-32 h-32 mx-auto object-cover rounded-lg '
          />
          <div className='border-none bg-pink-500 p-1 px-4 rounded-lg flex justify-center items-center absolute top-2 left-3 text-white font-[Poppins]'>
            {drink.rank}
          </div>
          <h2 className='text-xl font-semibold text-center mt-3 line-clamp-1'>
            {drink.title}
          </h2>
          <p className='text-gray-400 w-[80%] text-sm text-center mt-2 line-clamp-2 m-auto '>
            {drink.description}
          </p>
          <p className='text-pink-500 font-bold text-center mt-2'>
            ${drink.price}
          </p>
          <div className='flex justify-center mt-4'>
            <button className='px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 ' >
              Shop now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrinkCard;
