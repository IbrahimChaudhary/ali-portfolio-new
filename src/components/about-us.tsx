import Image from "next/image";
import { AccordionDemo } from "./accordian";

export default function Aboutus() {
  const classes =
    "text-white underline border-b-[1px] border-opacity-50 text-lg font-medium border-neutral-500 w-full py-5";
  return (
    <>

      <div className="my-12 flex md:flex-row flex-col items-center justify-between">
        
        <div className="relative h-[350px] md:h-[500px] my-12 pb-11 md:pl-7 w-full md:w-[46%] flex items-end">
          <div className="absolute inset-0 bg-center bg-no-repeat bg-contain bg-[url('/personal/pic2.png')] opacity-80"></div>
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="relative opacity-100 z-10  border-l border-b border-l-white h-[40%] w-[60%] flex justify-end  flex-col pb-6 px-5 ml-6 md:ml-0">
            <div className="text-8xl font-black">6</div>
            <div className="text-xl font-medium">
              YEARS OF DIGITAL EXPERIENCE
            </div>
          </div>
        </div>

        {/* <img className="w-full md:w-[48%] " src="" alt="" /> */}

        <div className="text-center md:text-left self-center md:w-[50%] w-full mt-20 md:mt-0">
      <div className="text-base font-bold mb-4">ABOUT ME</div>
        <div className="text-4xl font-bold w-full md:w-[70%]">
            Transforming Creativity into Reality
        </div>
        <div className="text-[#ECECEC] my-3">
        I am Ali, a professional in graphic design, UI/UX design, digital marketing, and development. My creativity and attention to detail drive impactful solutions.

        My mission is to inspire and transform businesses with exceptional design and marketing services, enabling all to thrive and succeed.
        </div>
        <div className="flex flex-col">
          <AccordionDemo/>
        </div>

        
        </div>
      </div>
    </>
  );
}
