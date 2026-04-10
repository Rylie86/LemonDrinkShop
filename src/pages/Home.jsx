import React from 'react'
import DrinkSwiper from '../components/DrinkSwiper'
import TopCategories from './TopCategories'
import Decript from './Decript'
import Trending from '../pages/Trending'
import NewDrinks from '../pages/NewDrinks'

const Home = () => {
  return (
    <div className='bg-pink-100 w-full h-auto pb-10 overflow-x-hidden'>
      <DrinkSwiper />
      <TopCategories />
      <Decript />
      <Trending />
      <NewDrinks />

    </div>
  )
}

export default Home
