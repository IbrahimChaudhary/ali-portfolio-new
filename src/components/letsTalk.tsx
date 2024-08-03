import Link from "next/link"


export default function Letstalk() {
    return (
       
        <Link href={"https://www.upwork.com/freelancers/alikhan852"} className="">
        <div className=" flex flex-col md:flex-row  items-center  justify-between bg-red-600 mt-[10%] p-2 md:p-14 rounded-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white">Let's talk.</h1>

          <button className="mt-7 md:mt-0  px-6 py-3 bg-white text-black font-bold md:text-xl text-base hover:opacity-80 rounded-2xl">
            Let's talk — Send a message
          </button>
        </div>
     
        </Link>
    )
  }
  