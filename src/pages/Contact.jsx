import emailjs from "@emailjs/browser";
import React, { useRef } from "react";
import { FiSend } from "react-icons/fi";

const Contact = () => {
  const form = useRef();
  function submit(e) {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_dmbrp6q",
        "template_g10d0oq",
        form.current,
        "P2aVtmgtdLJ_yKvm2",
      )
      .then(
        (rs) => {
          alert("Email you sent successfully.");
        },
        (err) => {
          alert("Error");
        },
      );
  }
  return (
    <div className='w-[95%] h-200 m-auto lg:p-16 shadow bg-pink-100 '>
      <h1 className='text-4xl font-bold text-center'>Send Us a Message</h1>
      <form action='' ref={form} className='' onSubmit={submit}>
        <div className='shadow grid gap-5 p-5 my-5 lg:w-[47%] md:w-[80%] max-sm: h-150 mt-5 m-auto bg-white '>
          <div className=' grid grid-cols-2 gap-5 w-120 md:ml-15 lg:ml-0 max-sm:grid-cols-1 m-auto'>
            <div className="">
              <label htmlFor='' className='block mb-2 font-semibold'>
                Full Name *
              </label>
              <input
                type='text'
                name='title'
                placeholder='Jonh Doe'
                className='w-full max-sm:w-[80%] border p-2 rounded-md '
              />
            </div>
            <div>
              <label htmlFor='' className='block mb-2 font-semibold'>
                Email *
              </label>
              <input
                type='email'
                name='email'
                placeholder='Jonh@example.com'
                className='w-full  max-sm:w-[80%] border p-2 rounded-md'
              />
            </div>
            <div>
              <label htmlFor='' className='block mb-2 font-semibold'>
                Phone Number *
              </label>
              <input
                type='text'
                name='phone'
                placeholder='123-456-7890'
                className='w-full border p-2 rounded-md max-sm:w-[80%]'
              />
            </div>
            <div>
              <label htmlFor='' className='block mb-2 font-semibold'>
                Subject *
              </label>
              <input
                type='text'
                name='subject'
                placeholder='Hoe can we help ?'
                className='w-full border p-2 rounded-md max-sm:w-[80%]'
              />
            </div>
            <div>
              <label htmlFor='' className='block mb-2 font-semibold'>
                Message *
              </label>
              <textarea
                type='text'
                name='message'
                placeholder='Your message here...'
                className='w-120 border p-2 height-100 rounded max-sm:w-[80%]'
              />
            </div>
          </div>
          <div className='p-3 bg-blue-600 border-0 cursor-pointer rounded max-sm:w-[80%] h-12'>
            <button className='flex pl-[35%]  gap-2 font-bold text-amber-50 justify-center items-center'>
               <FiSend className='text-amber-50 font-bold' /> Send Message
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Contact;
