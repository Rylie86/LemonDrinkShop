import React from 'react'
import Error from "../assets/Error.png"


const ErrorPage = () => {
  return (
    <div>
      <div className='bg-blue-100 w-[95%] h-150  justify-center items-center m-auto text-white text-xl font-bold overflow-hidden px-10 hidden lg:flex'>
                {/* Big Background text*/}
                <h1 className='absolute text-[30rem] font-bold text-white opacity-100 select-none'>
                  404
                </h1>
                {/* Image */}
                <div className='relative flex z-10 w-full left-80'>
                  <div className='relative ml-10'>
                    <img
                      src={Error}
                      alt='Error'
                      className='relative top-20 h-auto mr-10 w-full'
                    />
                  </div>
                 
                </div>
                
                {/* Text Description */}
                <div
                  className='absolute left-20 top-30 '
                  style={{ fontFamily: "Delius, cursive" }}
                >
                  <h1 className=' text-yellow-500 text-4xl  '>BIG ERROR</h1>
                </div>
                <div className='absolute right-10 bottom-15  flex justify-between items-center w-[30%]  '>
                  <p className='text-gray-400 flex flex-col justify-start  h-auto '>
                    <span
                      className='text-blue-500 text-3xl'
                      style={{ fontFamily: "Delius, cursive" }}
                    >
                      Page Error
                    </span>
                    Can Not Found !!
                  </p>
                  
                </div>
              </div>
              <div className='bg-blue-100 w-[95%] h-200 mt-20  justify-center items-center m-auto text-white text-xl font-bold overflow-hidden px-5 hidden md:flex lg:hidden '>
                        {/* Big Background text*/}
                        <h1 className='absolute text-[20rem] font-bold text-white opacity-100 select-none '>
                          404
                        </h1>
                        {/* Drink */}
                        <div className='relative flex items-center z-10 w-[80%] bottom-10 left-50'>
                          <div className='relative ml-1'>
                            <img
                              src={Error}
                              alt='error'
                              className='relative top-20 h-auto mr-9 w-60'
                            />
                          </div>
                          
                        </div>
                       
                        <div
                          className='absolute left-10 top-50 '
                          style={{ fontFamily: "Delius, cursive" }}
                        >
                          <h1 className=' text-yellow-500 text-4xl '>BIG ERROR !!</h1>
                        </div>
                        <div className='absolute right-5 top-110 flex justify-between items-center w-[30%]   '>
                          <p className='text-gray-400 flex flex-col justify-end h-auto '>
                            <span
                              className='text-blue-500 text-xl'
                              style={{ fontFamily: "Delius, cursive" }}
                            >
                              Error
                            </span>
                            Can Not Found !!
                          </p>
                        </div>
                      </div>
                      <div className='bg-blue-100 w-[95%] h-150  justify-center items-center m-auto text-white text-xl font-bold overflow-hidden px-5 hidden max-sm:flex md:hidden lg:hidden '>
                                {/* Big Background text*/}
                                <h1 className='absolute text-[12rem] font-bold text-white opacity-100 select-none '>
                                 404
                                </h1>
                                
                                <div className='relative flex items-center z-10 w-[90%] '>
                                  <div className='relative ml-1'>
                                    <img
                                      src={Error}
                                      alt='error'
                                      className='relative ml-10 mt-30 h-auto mr-9 w-60'
                                    />
                                  </div>
                                 
                                </div>
                                
                                <div
                                  className='absolute left-10 top-20 '
                                  style={{ fontFamily: "Delius, cursive" }}
                                >
                                  <h1 className=' text-yellow-500 text-4xl '>BIG ERROR !!</h1>
                                </div>
                                <div className='absolute left-10  top-120 flex justify-between items-center w-[90%] '>
                                  <p className='text-gray-400 flex flex-col justify-end h-auto '>
                                    <span
                                      className='text-blue-500 text-2xl ml-5'
                                      style={{ fontFamily: "Delius, cursive" }}
                                    >
                                      Page Error !!
                                    </span>
                                    Can Not Found !!
                                  </p>
                                </div>
                              </div>
    </div>
  )
}

export default ErrorPage
