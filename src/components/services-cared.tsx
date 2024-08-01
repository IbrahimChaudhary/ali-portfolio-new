import { servicesCardType } from "@/app/types/all-types";
import Link from "next/link";
export default function ServicesCard({
  description,
  heading,
  icon,
}: servicesCardType) {
  return (
    <>
      <div className="bg-backgorund  transition-all ease-linear border border-neutral-600 hover:border-neutral-300 border-opacity-80">
        <div className=" flex justify-start flex-col items-start  bg-neutral-800 bg-opacity-80 p-12 min-w-[233px] m-3  text-white">
          {icon}
          <div className="text-4xl font-bold mb-5">{heading}</div>
          <div className="text-[#ECECEC] mb-6">{description}</div>
          <Link className="underline flex  " href="/">
            <div className="flex justify-end items-center gap-1">
              <span>Read more</span>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}
