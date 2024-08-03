import { portfolioCardPageData } from "@/data/portfolio-page-data";
import { DirectionAwareHover } from "./ui/direction-aware-hover";
import { directionCardTypes } from "@/types/all-types";
import { nanoid } from "nanoid";

export default function PortfolioGrid() {
  return (
    <>  <h1 className="text-center text-5xl md:text-7xl font-bold my-16 cursor-none">PORTFOLIO</h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-9 ">
      {portfolioCardPageData.map((portfolioCard: directionCardTypes) => {
        return(
       <DirectionAwareHover imageUrl={portfolioCard.img}>
        {portfolioCard.head}

       </DirectionAwareHover>
        );
        })}
    </div>
    </>
  
  );
}
