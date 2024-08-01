import Image from "next/image";

export default function Aboutus() {
  const classes =
    "text-white underline border-b-[1px] border-opacity-50 text-lg font-medium border-neutral-500 w-full py-5";
  return (
    <>
      <div className="my-12">
        <div className="text-base font-medium mb-4">ABOUT ME</div>
        <div className="text-4xl font-bold">
          The creative adult is the child who survived.
        </div>
        <div className="text-[#ECECEC] my-3">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent
          rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean
          mollis pharetra mauris, id egestas enim vulputate vel.
        </div>
        <div className="flex flex-col">
          <div className={`${classes}`}>My Vision</div>
          <div className={`${classes}`}>My Mission</div>
          <div className={`${classes}`}>My Goal</div>
        </div>
        <div className="relative h-[300px] my-12 w-full flex justify-center items-center">
          <div className="absolute inset-0 bg-center bg-no-repeat bg-cover bg-[url('/test.jpg')] opacity-40"></div>
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="relative opacity-100 z-10  border-l border-b border-l-white h-[70%] w-[90%] flex justify-end flex-col pb-6 px-5">
            <div className="text-8xl font-black">25</div>
            <div className="text-xl font-medium">
              YEARS OF DIGITAL EXPERIENCE
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
