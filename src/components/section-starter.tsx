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
      <div>
        <div>{heading}</div>
        <div>{subheading}</div>
        <div>{description}</div>
      </div>
    </>
  );
}
