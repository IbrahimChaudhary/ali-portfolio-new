import { skillCardType } from "@/app/types/all-types";

export default function MySkillsCard({
  time,
  post,
  company,
  description,
}: skillCardType) {
  return (
    <>
      <div>
        <div>{time}</div>
        <div>{post}</div>
        <div>{company}</div>
        <div>{description}</div>
      </div>
    </>
  );
}
