import { servicesCardType } from "@/app/types/all-types";
export default function ServicesCard({
  description,
  heading,
  icon,
}: servicesCardType) {
  return (
    <>
      <div>
        <div>{description}</div>
        <div>{heading}</div>
        <div>{icon}</div>
      </div>
    </>
  );
}
