import { skillPercentageType } from "@/app/types/all-types";
export default function SkillPercentage({
  percent,
  skill,
}: skillPercentageType) {
  return (
    <>
      <div className=" flex flex-col w-full gap-2 ">
        <div className="text-[15px] font-bold">{skill}</div>
        <div className="w-full h-[1px] bg-white bg-opacity-40 relative">
          <div
            style={{ width: `${percent}%` }}
            className={` flex-row-reverse h-[1px] bg-white absolute flex justify-start items-end  `}
          >
            <span className="mb-3 font-semibold">{percent}%</span>
          </div>
        </div>
      </div>
    </>
  );
}
