import { portfolioCardPageData } from "@/data/portfolio-page-data";
import { DirectionAwareHover } from "./ui/direction-aware-hover";
import { directionCardTypes } from "@/types/all-types";
import { nanoid } from "nanoid";

export default function PortfolioGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {portfolioCardPageData.map((portfolioCard: directionCardTypes) => {
        return(
       <DirectionAwareHover imageUrl={portfolioCard.img}>
        {portfolioCard.head}

       </DirectionAwareHover>
        );
        })}
    </div>
  );
}
