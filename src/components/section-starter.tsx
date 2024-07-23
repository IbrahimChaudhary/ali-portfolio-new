import AOS from "aos";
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
  AOS.init();
  return (
    <>
      <div data-aos="fade-in">
        <div>{heading}</div>
        <div>{subheading}</div>
        <div>{description}</div>
      </div>
    </>
  );
}
