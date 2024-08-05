import { FacebookIcon ,TwitterIcon , InstagramIcon , LinkedinIcon } from "lucide-react";
export default function Contact() {
  return (
    <>
      <div className="flex md:flex-row flex-col-reverse relative bg-black text-white  items-center">
        <img className= "hidden md:block w-full h-full md:w-[60%] z-[100] " src="/personal/about-section-pic.png" alt="Ali Khan" />
        <div className="relative md:absolute mt-44 md:mt-0 left-0 top-[56%] rotate-0 md:-rotate-3 md:left-[60%] transform -translate-x-0 md:-translate-x-1/2 bg-[#161616] p-4 md:p-7 text-lg w-full md:w-[50%] bg-white-600 rounded-md bg-clip-padding backdrop-filter backdrop-blur-2xl bg-opacity-10 border border-gray-100 shadow-md shadow-white ">
  <div className="relative">
    <h1 className="font-bold text-5xl ml-0 md:ml-36 relative md:absolute -top-28">
      ALI KHAN
    </h1>
    <p className="-mt-10 md:mt-32">
    My Mission is to deliver top-notch designs and digital solutions that make brands shine. My mission is to understand the unique needs of each client and provide customized solutions that align with their goals.
    </p>
  </div>
</div>

          </div>
       
    </>
  );
}
