import React from 'react'
import google from "../../assets/google.png";
import ios from "../../assets/ios.png"
import '@fortawesome/fontawesome-free/css/all.min.css';

const Footer = () => {
  return (
    <footer className="bg-[#ebeeef] text-[#002f34] pt-10 pb-5 font-sans">
      <div className="flex flex-wrap justify-between max-w-7xl mx-auto px-5 gap-6 md:gap-4">
        
        {/* Popular Locations */}
        <div className="flex-1 min-w-[200px] mb-5">
          <h3 className="text-base font-bold mb-4 text-[#002f34]">POPULAR LOCATIONS</h3>
          <ul className="list-none p-0">
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Kolkata</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Mumbai</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Chennai</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Pune</li>
          </ul>
        </div>

        {/* Trending Locations */}
        <div className="flex-1 min-w-[200px] mb-5">
          <h3 className="text-base font-bold mb-4 text-[#002f34]">TRENDING LOCATIONS</h3>
          <ul className="list-none p-0">
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Bhubaneshwar</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Hyderabad</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Chandigarh</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Nashik</li>
          </ul>
        </div>

        {/* About Us */}
        <div className="flex-1 min-w-[200px] mb-5">
          <h3 className="text-base font-bold mb-4 text-[#002f34]">ABOUT US</h3>
          <ul className="list-none p-0">
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">About OLX Group</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Careers</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Contact Us</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">OLXPeople</li>
          </ul>
        </div>

        {/* OLX */}
        <div className="flex-1 min-w-[200px] mb-5">
          <h3 className="text-base font-bold mb-4 text-[#002f34]">OLX</h3>
          <ul className="list-none p-0">
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Help</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Sitemap</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Legal & Privacy Information</li>
            <li className="mb-2.5 text-sm text-gray-600 hover:text-[#002f34] cursor-pointer transition-colors">Blog</li>
          </ul>
        </div>

        {/* Follow Us */}
        <div className="flex-1 min-w-[200px] mb-5">
          <h3 className="text-base font-bold mb-4 text-[#002f34]">FOLLOW US</h3>
          
          {/* Social Icons */}
          <div className="flex gap-2.5 mb-4">
            <a href="#" className="w-8 h-8 bg-[#002f34] text-white flex items-center justify-center rounded-full no-underline text-xs font-bold hover:bg-opacity-80 transition-all">
              <i className="fa-brands fa-facebook"></i>
            </a>
            <a href="#" className="w-8 h-8 bg-[#002f34] text-white flex items-center justify-center rounded-full no-underline text-xs font-bold hover:bg-opacity-80 transition-all">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#" className="w-8 h-8 bg-[#002f34] text-white flex items-center justify-center rounded-full no-underline text-xs font-bold hover:bg-opacity-80 transition-all">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#" className="w-8 h-8 bg-[#002f34] text-white flex items-center justify-center rounded-full no-underline text-xs font-bold hover:bg-opacity-80 transition-all">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </div>

          {/* App Store Badges */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5">
            <a href="#" className="inline-block hover:opacity-80 transition-opacity">
              <img src={ios} alt="Get it on App Store" className="w-[150px] h-auto" />
            </a>
            <a href="#" className="inline-block hover:opacity-80 transition-opacity">
              <img src={google} alt="Get it on Google Play" className="w-[150px] h-auto" />
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-gray-300 pt-5 text-center text-xs text-gray-600 max-w-7xl mx-auto px-5 mt-5">
        <p className="mb-1">Other Countries: Pakistan - South Africa - Indonesia</p>
        <p>Free Classifieds in India. © 2006-2024 OLX</p>
      </div>
    </footer>
  )
}

export default Footer