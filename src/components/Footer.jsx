import React from "react";
import { FaPhoneAlt, FaFacebookF, FaTwitter, FaYoutube, FaTelegram } from "react-icons/fa";
import { FaLocationDot, FaInstagram } from "react-icons/fa6";
import { TbMessageChatbotFilled } from "react-icons/tb";
import image from "../assets/image.png";

const LemonDrinkShopFooter = () => {
  return (
    <footer className="bg-pink-200  text-white">
      {/* Main Content */}
      <div className="w-[90%] md:w-[80%] m-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-10">

        {/* About */}
        <div>
          <div className="flex gap-2 items-center mb-4">
            <img
              className="h-10"
              src={image}
              alt="LemonDrinkShop Logo"
            />
            <span className="text-2xl font-bold text-pink-900">LemonDrinkShop</span>
          </div>
          <p className="text-pink-900 text-sm mb-4">
            Refreshing your day with delicious drinks. Explore smoothies, coffee, soda, and matcha — all in one place!
          </p>
          <ul className="text-pink-900 text-sm space-y-2">
            <li className="flex items-center gap-2">
              <TbMessageChatbotFilled /> support@lemondrinkshop.com
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt /> +1 (555) 123-4567
            </li>
            <li className="flex items-center gap-2">
              <FaLocationDot /> 123 Lemon St, Beverage City
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-pink-900">Quick Links</h3>
          <ul className="space-y-2 cursor-pointer">
            <li className="hover:text-pink-400">About Us</li>
            <li className="hover:text-pink-400">Menu</li>
            <li className="hover:text-pink-400">Branches</li>
            <li className="hover:text-pink-400">Pricing</li>
            <li className="hover:text-pink-400">Blog</li>
            <li className="hover:text-pink-400">Contact</li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-pink-900">Categories</h3>
          <ul className="space-y-2 cursor-pointer">
            <li className="hover:text-pink-400">Smoothie</li>
            <li className="hover:text-pink-400">Coffee</li>
            <li className="hover:text-pink-400">Hot Coffee</li>
            <li className="hover:text-pink-400">Soda</li>
            <li className="hover:text-pink-400">Matcha</li>
            <li className="hover:text-pink-400">Special Drinks</li>
          </ul>
        </div>

        {/* Support & Newsletter */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-pink-900">Support</h3>
          <ul className="space-y-2 cursor-pointer mb-4">
            <li className="hover:text-pink-400">Help Center</li>
            <li className="hover:text-pink-400">Terms of Service</li>
            <li className="hover:text-pink-400">Privacy Policy</li>
            <li className="hover:text-pink-400">Refund Policy</li>
            <li className="hover:text-pink-400">FAQ</li>
            <li className="hover:text-pink-400">Career</li>
          </ul>

          <div>
            <p className="font-semibold mb-2 text-pink-900">Subscribe to Newsletter</p>
            <div className="flex gap-2 max-sm:flex-col">
              <input
                type="email"
                placeholder="Your email"
                className="p-2 rounded-xl border-none w-full text-pink-900"
              />
              <button className="bg-pink-400 hover:bg-pink-500 text-white font-bold px-4 py-2 rounded-xl">
                Subscribe
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="bg-pink-300 py-4 px-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <div className="text-center md:text-left text-pink-900">© 2024 LemonDrinkShop. All rights reserved.</div>

        <div className="flex justify-center gap-3">
          <div className="w-10 h-10 bg-pink-400 rounded-full flex items-center justify-center hover:bg-pink-500"><FaFacebookF /></div>
          <div className="w-10 h-10 bg-pink-400 rounded-full flex items-center justify-center hover:bg-pink-500"><FaTwitter /></div>
          <div className="w-10 h-10 bg-pink-400 rounded-full flex items-center justify-center hover:bg-pink-500"><FaYoutube /></div>
          <div className="w-10 h-10 bg-pink-400 rounded-full flex items-center justify-center hover:bg-pink-500"><FaTelegram /></div>
          <div className="w-10 h-10 bg-pink-400 rounded-full flex items-center justify-center hover:bg-pink-500"><FaInstagram /></div>
        </div>

        <div className="flex justify-center md:justify-end gap-2 text-pink-900">
          <span>We accept:</span>
          <div className="px-2 bg-pink-400 font-bold rounded">VISA</div>
          <div className="px-2 bg-pink-400 font-bold rounded">MC</div>
          <div className="px-2 bg-pink-400 font-bold rounded">AMEX</div>
        </div>
      </div>
    </footer>
  );
};

export default LemonDrinkShopFooter;