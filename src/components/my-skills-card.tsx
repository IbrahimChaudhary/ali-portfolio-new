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
      <div className="transition-all ease-linear hover:bg-neutral-800 hover:bg-opacity-80 p-10 min-w-[263px] w-full border border-neutral-600 hover:border-neutral-300 border-opacity-80 text-white">
        <div className="font-medium text-[14px] text-white mb-[17px]">
          <div>{time}</div>
          <div className="mt-3 text-2xl">{post}</div>
        </div>
        <div className="text-3xl font-bold mb-5">{company}</div>
        <div className="text-[#ECECEC] mb-6">{description}</div>
     
      </div>
    </>
  );
}
