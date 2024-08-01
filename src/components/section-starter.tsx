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
      <div className="my-12">
        <div className="text-base font-medium mb-4">{heading}</div>
        <div className="text-4xl font-bold">{subheading}</div>
        <div className="text-[#ECECEC] my-3 border-l border-neutral-500  px-5">
          {description}
        </div>
      </div>
    </>
  );
}
