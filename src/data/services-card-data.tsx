import { servicesCardType } from "../types/all-types";
import { Palette } from "lucide-react";
import { UserPen } from "lucide-react";
import { Globe } from "lucide-react";
import { Medal } from "lucide-react";
const iconClassNames = "w-16 h-16 mr-8 mb-10";
export const servicesCardData: servicesCardType[] = [
  {
    icon: <Palette strokeWidth={1} className={iconClassNames} />,
    description:
    "Crafting intuitive and engaging user experiences that seamlessly blend functionality and aesthetics. My designs ensure users can easily navigate and enjoy your digital platforms.",
    heading: "UI/UX Design",
  },
  {
    icon: <UserPen strokeWidth={1} className={iconClassNames} />,
    description:
      "Creating unique and memorable logos that perfectly represent your brand identity. My designs capture the essence of your business and leave a lasting impression.",
    heading: "Logo Design",
  },
  {
    icon: <Globe strokeWidth={1} className={iconClassNames} />,
    description:
      "Designing responsive, user-friendly websites that captivate and engage your audience. My web designs are tailored to reflect your brand and drive results.",
    heading: "Web Design",
  },
  {
    icon: <Medal strokeWidth={1} className={iconClassNames} />,
    description:
      "Building strong, memorable brand identities that resonate with your target audience. My branding solutions help you stand out and create a lasting impression.",
    heading: "Branding",
  },
];
