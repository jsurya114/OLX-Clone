import React from 'react';
import Arrow from '../../assets/Arrow';

const Banner = () => {
  return (
    <div className="relative w-full pt-[70px] z-[1] bg-[#f7f8f9]">
      <div className="w-full">
        <div className="flex items-center md:justify-start p-2.5 px-4 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] overflow-x-auto">
            <div className="flex items-center mr-4 flex-shrink-0">
                <span className="font-bold text-sm mr-2 text-[#002f34] cursor-pointer hover:text-[#ff8a3d]">ALL CATEGORY</span>
                <Arrow/>
            </div>
            <div className="flex gap-3 flex-nowrap md:flex-wrap">
                <span className="py-1.5 px-3 bg-[#f7f8f9] rounded text-sm text-[#002f34] cursor-pointer hover:bg-[#ff8a3d] hover:text-white whitespace-nowrap">Cars</span>
                <span className="py-1.5 px-3 bg-[#f7f8f9] rounded text-sm text-[#002f34] cursor-pointer hover:bg-[#ff8a3d] hover:text-white whitespace-nowrap">Motorcycles</span>
                <span className="py-1.5 px-3 bg-[#f7f8f9] rounded text-sm text-[#002f34] cursor-pointer hover:bg-[#ff8a3d] hover:text-white whitespace-nowrap">Mobile Phones</span>
                <span className="py-1.5 px-3 bg-[#f7f8f9] rounded text-sm text-[#002f34] cursor-pointer hover:bg-[#ff8a3d] hover:text-white whitespace-nowrap">For Sale: Houses & Apartments</span>
                <span className="py-1.5 px-3 bg-[#f7f8f9] rounded text-sm text-[#002f34] cursor-pointer hover:bg-[#ff8a3d] hover:text-white whitespace-nowrap">Scooters</span>
                <span className="py-1.5 px-3 bg-[#f7f8f9] rounded text-sm text-[#002f34] cursor-pointer hover:bg-[#ff8a3d] hover:text-white whitespace-nowrap">Commercial & Other Vehicles</span>
                <span className="py-1.5 px-3 bg-[#f7f8f9] rounded text-sm text-[#002f34] cursor-pointer hover:bg-[#ff8a3d] hover:text-white whitespace-nowrap">For Rent: Houses & Apartments</span>
            </div>
        </div>
        <div className="relative w-full h-[200px] md:h-[300px]">
            <img src="/Images/banner copy.png" alt="" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  )
}

export default Banner