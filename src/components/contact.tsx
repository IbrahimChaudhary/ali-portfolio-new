import { FacebookIcon ,TwitterIcon , InstagramIcon , LinkedinIcon } from "lucide-react";
export default function Contact() {
  return (
    <>
      <div className="flex md:flex-row flex-col-reverse relative bg-black text-white  items-center">
        <img className="w-full h-full md:w-[50%] md:h-[90%]" src="/personal/my pic.png" alt="Ali Khan" />
        <div className="relative md:absolute mt-44 md:mt-0 left-0 top-[48%] md:left-[65%] transform -translate-x-0 md:-translate-x-1/2 bg-[#161616] p-4 md:p-7 text-lg w-full md:w-[50%]">
          <div className="relative">
            <h1 className="font-bold text-5xl relative md:absolute -top-28 ">
              ALI KHAN
            </h1>
            <p className="-mt-10 md:-mt-0">
              I am Ali, a highly skilled and versatile professional specializing in graphic design, UI/UX design, digital marketing, and development. My journey in the digital world has equipped me with a diverse skill set and a passion for creating innovative solutions that make a real impact.
            </p>
            {/* <ul className="mt-6 space-y-2 list-disc ">

              <h1>Why Choose Me</h1>
              <div className="flex gap-4 items-center">
              
              <li className="">With years of experience in the industry, I bring a wealth of knowledge and expertise to every project.</li>
              </div>
              <div className="flex gap-4 items-center">
              
              <li className="">My passion for creative design ensures that every project is unique and tailored to the client’s needs.</li>
              </div>
              <div className="flex gap-4 items-center">
              
              <li className="">I prioritize understanding my clients’ needs and building strong, collaborative relationships.</li>
              </div>
            </ul> */}
          </div>
        </div>
      </div>
    </>
  );
}
