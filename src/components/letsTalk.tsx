import Link from "next/link"


export default function Letstalk() {
    return (
       
        <Link href={"https://www.upwork.com/freelancers/alikhan852"} className="">
        <div className=" flex flex-col md:flex-row  items-center  justify-between bg-white mt-[10%] p-2 md:p-14 rounded-2xl text-black">
          <h1 className="text-4xl md:text-6xl font-bold">Hire Me</h1>

          <button className="mt-7 md:mt-0  px-6 py-3 bg-black text-white font-bold md:text-xl text-base hover:opacity-80 rounded-2xl">
            Hire Me — Send a message
          </button>
        </div>
     
        </Link>
    )
  }
  