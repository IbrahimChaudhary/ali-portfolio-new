import { skillPercentageType } from "@/app/types/all-types";
export default function SkillPercentage({
  percent,
  skill,
}: skillPercentageType) {
  return (
    <>
      <div>
        <div>{percent}</div>
        <div>{skill}</div>
      </div>
    </>
  );
}
