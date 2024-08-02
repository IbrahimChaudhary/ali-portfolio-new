type SectionStarterPropsTypes = {
  heading: string;
  subheading: string;
  description: string;
};
export default function SectionStarter({
  heading,
  subheading,
  description,
}: SectionStarterPropsTypes) {
  return (
    <>
      <div className="my-20">
        <div className="text-base font-medium mb-4">{heading}</div>
        <div className="block md:flex  gap-10">
        <div className="text-6xl font-bold">{subheading}</div>
        <div className="text-[#ECECEC] my-3 border-l border-neutral-500  px-5 w-full md:w-[60%]">
          {description}
          </div>
        </div>
      </div>
    </>
  );
}
