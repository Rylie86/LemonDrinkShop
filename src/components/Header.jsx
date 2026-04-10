import React from "react";
import { Link } from "react-router-dom";
import image from "../assets/image.png";
import { IoMenu } from "react-icons/io5";
import { FaTimes } from "react-icons/fa";
import { useState } from "react";
import { IoPersonSharp } from "react-icons/io5";
import { GrCart } from "react-icons/gr";
import Login from "../log/Login";

const Header = () => {
  const [toggle, setToggle] = useState(true);
  const [menu, setMenu] = useState("menu");
  
  return (
    <div className='bg-yellow-50 w-full h-16 sticky top-0 z-50 justify-between flex'>
      <div className='w-24 lg:ml-20 md:ml-10 max-sm:ml-5'>
        <img src={image} alt='' />
      </div>
      {/* computer */}
      <div className='hidden lg:flex relative  w-150 h-full  justify-end  left-50 gap-5'>
        <ul className=' flex gap-10  items-center text-xl font-bold text-pink-400  '>
          <li
            className={`hover:text-pink-500  ${menu === "home" ? "text-pink-600 underline" : ""}`}
            onClick={() => setMenu("home")}
          >
            <Link to='/'>HOME</Link>
          </li>
          <li
            onClick={() => setMenu("about")}
            className={`hover:text-pink-500
${menu === "about" ? "text-pink-600 underline" : ""}`}
          >
            <Link to='/about'>ABOUT</Link>
          </li>
          <li
            onClick={() => setMenu("drink")}
            className={`hover:text-pink-500
${menu === "drink" ? "text-pink-600 underline" : ""}`}
          >
            <Link to='/drink'>DRINK</Link>
          </li>
          
          <li
            onClick={() => setMenu("contact")}
            className={`hover:text-pink-500 
${menu === "contact" ? "text-pink-600 underline" : ""}`}
          >
            <Link to='/contact'>CONTACT</Link>
          </li>
        </ul>
        <ul className=' flex gap-5 items-center justify-center text-xl text-pink-400 cursor-pointer'>
          <li className='hover:text-pink-500'>
            <Link to='/cart'>
              <GrCart />
            </Link>
          </li>
          <li className='hover:text-pink-500'>
            <Link to='/login' >
            <IoPersonSharp  />
            </Link>
          </li>
        </ul>
      </div>
      {/* tablet */}
      <div className='hidden md:flex lg:hidden relative items-center w-150 h-full  '>
        <ul className=' flex ml-15 mr-2 gap-6 justify-center items-center text-xl font-bold text-pink-400 '>
          <li
            className={`hover:text-pink-500  ${menu === "home" ? "text-pink-600 underline" : ""}`}
            onClick={() => setMenu("home")}
          >
            <Link to='/'>HOME</Link>
          </li>
          <li
            className={`hover:text-pink-500  ${menu === "about" ? "text-pink-600 underline" : ""}`}
            onClick={() => setMenu("about")}
          >
            <Link to='/about'>ABOUT</Link>
          </li>
          <li
            className={`hover:text-pink-500  ${menu === "drink" ? "text-pink-600 underline" : ""}`}
            onClick={() => setMenu("drink")}
          >
            <Link to='/drink'>DRINK</Link>
          </li>
          
          <li
            className={`hover:text-pink-500  ${menu === "contact" ? "text-pink-600 underline" : ""}`}
            onClick={() => setMenu("contact")}
          >
            <Link to='/contact'>CONTACT</Link>
          </li>
        </ul>
        <ul className=' ml-2 flex gap-2 items-center justify-center text-xl text-pink-400 cursor-pointer l'>
          <li className='hover:text-pink-500'>
            <Link to='/cart' >
            <GrCart />
            </Link>
          </li>
          <li className='hover:text-pink-500'>
            <Link to='/login' >
            <IoPersonSharp />
            </Link>
          </li>
        </ul>
      </div>
      {/* mobile */}
      <div className=''>
        <div className='flex gap-6 mt-5 justify-center items-center text-pink-400 relative lg:hidden md:hidden'>
          <Link to='/cart'>
            <GrCart className='text-2xl ' />
          </Link>

          <Link to='/login'>
            <IoPersonSharp className='text-2xl ' />
          </Link>
          
        </div>
        <div className='flex justify-center mt-2 bottom-0 items-center mr-5 relative w-10 ml-40 md:hidden lg:hidden cursor-pointer'>
          {toggle ? (
            <IoMenu
              onClick={() => setToggle(false)}
              className='flex items-center text-pink-300 justify-end font-bold text-5xl cursor-pointer relative bottom-10'
            />
          ) : (
            <FaTimes
              onClick={() => setToggle(true)}
              className='flex items-center text-pink-300 justify-end font-bold text-4xl cursor-pointer relative bottom-10 '
            />
          )}
        </div>

        <div
          className={`absolute right-0 h-60 w-full bg-white shadow-md  transform transition-all duration-300 md:hidden lg:hidden  justify-end ${
            !toggle ? "max-h-70 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className='flex flex-col relative z-10 bottom-5 gap-5 text-pink-400 font-bold text-xl justify-center items-center bg-pink-100 h-full w-full '>
            <li
              onClick={() => setToggle(true)}
              className='hover:text-pink-600 hover:underline'
            >
              <Link to='/'>HOME</Link>
            </li>
            <li
              onClick={() => setToggle(true)}
              className='hover:text-pink-600 hover:underline'
            >
              <Link to='/about'>ABOUT</Link>
            </li>
            <li
              onClick={() => setToggle(true)}
              className='hover:text-pink-600 hover:underline'
            >
              <Link to='/drink'>DRINK</Link>
            </li>
            <li
              onClick={() => setToggle(true)}
              className='hover:text-pink-600 hover:underline'
            >
              <Link to='/contact'>CONTACT</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
