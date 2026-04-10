import React from "react";
import Drinks from "../data/Data";
import DrinkCard from "./DrinkCard";

const Trending = () => {
  const topDrinks = Drinks.filter((drink) => drink.rank === "Top");
  return (
    <div className='bg-pink-200 w-[95%] h-auto m-auto '>
      <h1
        className='text-white text-4xl text-center pt-10 font-bold '
        style={{ fontFamily: "Delius, cursive" }}
      >
        Trending Products
      </h1>

      <div className=' md:w-[78%] lg:w-[82%]  grid lg:grid-cols-4 grid-rows-2 md:grid-cols-2  gap-4 pt-10 m-auto '>
        {topDrinks.map((drink) => (
         <DrinkCard key={drink.id} drink={drink} />
        ))}
      </div>
    </div>
  );
};

export default Trending;
