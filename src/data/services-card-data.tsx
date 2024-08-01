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
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean mollis pharetra mauris, id egestas enim vulputate vel. ",
    heading: "UI Design",
  },
  {
    icon: <UserPen strokeWidth={1} className={iconClassNames} />,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean mollis pharetra mauris, id egestas enim vulputate vel. ",
    heading: "UX Design",
  },
  {
    icon: <Globe strokeWidth={1} className={iconClassNames} />,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean mollis pharetra mauris, id egestas enim vulputate vel. ",
    heading: "Web Design",
  },
  {
    icon: <Medal strokeWidth={1} className={iconClassNames} />,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean mollis pharetra mauris, id egestas enim vulputate vel. ",
    heading: "Branding",
  },
];
