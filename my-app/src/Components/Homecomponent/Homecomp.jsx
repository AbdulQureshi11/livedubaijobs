import React from 'react'
import hero from '../../assests/Images/heroimage1.png'
const Homecomp = () => {
  return (
    <div className="flex items-center px-[70px] pb-[70px] pt-[2px]">
      {/* Left Section */}
      <div className="w-[54%] min-h-[620px] flex flex-col justify-center">
        {/* Small badge */}

        {/* Main heading */}
        <h1 className="text-[120px] leading-[88px] font-teko font-bold text-[#1f2a44]">
          Discover
        </h1>

        <h1 className="text-[105px] leading-[78px] font-teko font-bold text-[#1f2a44] mb-2">
          more than
        </h1>

        <div className="relative inline-block w-fit">
          <h1 className="text-[120px] leading-[88px] font-teko font-bold text-[#2ea8ff] relative z-10">
            5000+ Jobs
          </h1>
        </div>

        {/* Description */}
        <p className="text-[18px] leading-[32px] text-[#6b7280] mb-3 max-w-[620px]">
          Great platform for the job seeker that searching for new career heights
          and passionate about startups.
        </p>

        {/* Search Box */}
        <div className="w-[95%] bg-white rounded-[18px] shadow-[0_10px_35px_rgba(15,23,42,0.08)] p-3 flex items-center gap-3 mb-2 border border-[#eef0f6]">
          {/* Job Input */}
          <div className="flex items-center gap-3 w-[45%] px-4 py-3 rounded-[14px] bg-[#fafbff]">
            <span className="text-[20px] text-gray-400"></span>
            <input
              type="text"
              placeholder="Job title or keyword"
              className="w-full bg-transparent outline-none text-[15px] text-[#1f2a44] placeholder:text-gray-400"
            />
          </div>

          {/* Location Input */}
          <div className="flex items-center gap-3 w-[30%] px-4 py-3 rounded-[14px] bg-[#fafbff] border-l border-[#eceef5]">
            <span className="text-[18px] text-gray-400"></span>
            <input
              type="text"
              placeholder="Florence, Italy"
              className="w-full bg-transparent outline-none text-[15px] text-[#1f2a44] placeholder:text-gray-400"
            />
          </div>

          {/* Button */}
          <button className="w-[25%] bg-[#4f46e5] hover:bg-[#4338ca] text-white font-semibold text-[16px] py-4 rounded-[14px] transition-all duration-300 shadow-md cursor-pointer">
            Search my job
          </button>
        </div>

        {/* bottom small text */}
        <p className="text-[14px] text-[#8b90a1]">
          Popular UI Designer, UX Researcher, Android, Admin
        </p>
      </div>

      {/* Right Section */}
      <div className="w-[76%] min-h-[620px] flex items-center justify-center relative">
        {/* Main image placeholder */}
        <div className="w-[%] h-[560px] flex items-center justify-center">
          <img src={hero} alt="" className='flex w-[200%]' />
        </div>

        {/* floating card */}
        <div className="absolute bottom-[90px] left-[150px] bg-white px-5 py-4 rounded-[18px] shadow-[0_10px_35px_rgba(15,23,42,0.12)] border border-[#eef0f6]">
          <p className="text-[13px] text-[#8b90a1] mb-1">Trusted by</p>
          <h3 className="text-[20px] font-bold text-[#1f2a44]">Top Startups</h3>
        </div>

        {/* floating badge */}
        <div className="absolute top-[70px] right-[20px] bg-[#4f46e5] text-white px-5 py-3 rounded-[16px] shadow-lg">
          <p className="text-[13px]">Fast Hiring</p>
          <h3 className="text-[20px] font-bold">24/7 Jobs</h3>
        </div>
      </div>
    </div>
  )
}

export default Homecomp