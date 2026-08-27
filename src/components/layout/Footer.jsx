import { Share2 } from "lucide-react";
import { IoMdLink } from "react-icons/io";
import { MdOutlinePlayArrow, MdOutlineShare } from "react-icons/md";

const Footer = () => {
  return (
    <div className="bg-bg-base-dark pt-16 pb-[32px] px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 ">
        {/* First */}
        <div className=" col-span-1 lg:col-span-2 flex flex-col gap-[23px] pr-[32px]">
          <div className="flex flex-row gap-3">
            <div className="w-12 h-12">
              <img
                src="/icons/logo.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <h4 className="text-text-forth text-[32px] leading-[41.6px] font-extrabold">
              iLearnAyu
            </h4>
          </div>
          <p className="text-[16px] leading-[25.6px] text-text-secondary">
            Your premium sanctuary for ancient wisdom and modern learning.
            Elevating Ayurvedic education for the aspiring minds of tomorrow.
          </p>
          <div className="flex flex-row gap-4">
            <button className="bg-bg-social w-10 h-10 rounded-full  flex items-center justify-center">
              <MdOutlineShare className="w-5 h-5 text-text-secondary " />
            </button>
            <button className="bg-bg-social w-10 h-10 rounded-full  flex items-center justify-center">
              <MdOutlinePlayArrow className="w-6 h-6 text-text-secondary " />
            </button>
            <button className="bg-bg-social w-10 h-10 rounded-full  flex items-center justify-center">
              <IoMdLink className="w-6 h-6 text-text-secondary " />
            </button>
          </div>
        </div>
        {/* Second */}
        <div className="col-span-1">
          <div className="flex flex-col gap-[15px]">
            <h5 className="text-text-primary text-[14px] font-bold">
              PLATFORM
            </h5>
            <div>
              <ul className="flex flex-col gap-[11px]">
                <li className="text-sm font-medium text-text-secondary">
                  About Us
                </li>
                <li className="text-sm font-medium text-text-secondary">
                  Pricing
                </li>
                <li className="text-sm font-medium text-text-secondary">
                  Faculty
                </li>
                <li className="text-sm font-medium text-text-secondary">
                  Contact
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* Third */}
        <div className="col-span-1">
          <div className="flex flex-col gap-[15px]">
            <h5 className="text-text-primary text-[14px] font-bold">
              CURRICULUM
            </h5>
            <div>
              <ul className="flex flex-col gap-[11px]">
                <li className="text-sm font-medium text-text-secondary">
                  BAMS 1st Year
                </li>
                <li className="text-sm font-medium text-text-secondary">
                  BAMS 2nd Year{" "}
                </li>
                <li className="text-sm font-medium text-text-secondary">
                  BAMS 3rd Year
                </li>
                <li className="text-sm font-medium text-text-secondary">
                  PG Prep
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* Forth */}
        <div className="col-span-1 lg:col-span-2">
          <div className="flex flex-col gap-[16px]">
            <h5 className="text-text-primary text-[14px] font-bold">
              STAY UPDATED
            </h5>
            <p className="text-sm text-text-secondary ">
              Subscribe to our newsletter for the latest updates on courses and
              Ayurvedic insights.
            </p>
            <div className="flex justify-between items-center gap-2">
              <input
                type="text"
                placeholder="Enter your email"
                className="px-4 py-3 bg-bg-base rounded-[12px] w-full"
              />
              <button className="bg-bg-primary px-6 py-3 rounded-[12px] text-white">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-12">
        <p className="text-sm text-text-secondary">
          © 2024 iLearnAyu. All rights reserved.
        </p>
        <div>
          <ul className="flex gap-6 ">
            <li className="text-xs text-text-secondary">Privacy Policy</li>
            <li className="text-xs text-text-secondary">Privacy Policy</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
