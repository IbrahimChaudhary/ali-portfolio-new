import Image from "next/image";
import { AccordionDemo } from "./accordian";

export default function Aboutus() {
  const classes =
    "text-white underline border-b-[1px] border-opacity-50 text-lg font-medium border-neutral-500 w-full py-5";
  return (
    <>

      <div className="my-12 flex md:flex-row flex-col items-center justify-between">

        <img className="w-full md:w-[48%] " src="/personal/about-img.jpg" alt="" />

        <div className="text-center md:text-left self-center md:w-[50%] w-full mt-20 md:mt-0">
      <div className="text-base font-bold mb-4">ABOUT ME</div>
        <div className="text-4xl font-bold w-full md:w-[70%]">
            Transforming Creativity into Reality
        </div>
        <div className="text-[#ECECEC] my-3">
        I am Ali, a passionate graphic designer, UI/UX designer, digital marketer, and  developer. With a keen eye for detail and a love for creative designs, I strive to bring innovative solutions to life. 
        </div>
        <div className="flex flex-col">
          <AccordionDemo/>
        </div>
        
        </div>
      </div>
    </>
  );
}
