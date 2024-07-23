import * as React from "react";
import { portfolioCardData } from "@/app/data/portfolio-card-data";
import { portfolioCradType } from "@/app/types/all-types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { nanoid } from "nanoid";

export function WorkCarousel() {
  return (
    <>
      <div className="w-full justify-center flex items-center ">
        <Carousel
          opts={{
            align: "center",
          }}
          className="w-[90%]"
        >
          <CarouselContent>
            {portfolioCardData.map((portfolioCard: portfolioCradType) => (
              <CarouselItem
                key={nanoid()}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1">
                  <img src={portfolioCard.img} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </>
  );
}
