import { skillCardType } from "@/app/types/all-types";
import Link from "next/link";
export default function MySkillsCard({
  time,
  post,
  company,
  description,
}: skillCardType) {
  return (
    <>
      <div className="transition-all ease-linear hover:bg-neutral-800 hover:bg-opacity-80 p-12 min-w-[233px] w-full border border-neutral-600 hover:border-neutral-300 border-opacity-80 text-white">
        <div className="font-medium text-[17px] flex gap-1 text-white mb-[14px]">
          <div>{time}</div>
          <div>{post}</div>
        </div>
        <div className="text-4xl font-bold mb-5">{company}</div>
        <div className="text-[#ECECEC] mb-6">{description}</div>
        <Link className="underline flex  " href="/">
          <div className="flex justify-end items-center gap-1">
            <span>Read more</span>
          </div>
        </Link>
      </div>
    </>
  );
}
