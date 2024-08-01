import * as React from "react";
import { portfolioCardData } from "@/data/portfolio-card-data";
import { portfolioCradType } from "@/types/all-types";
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
          className="w-[90%] flex flex-col justify-center items-center"
        >
          <CarouselContent className="relative">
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

          <div className="flex mt-7 mr-10 gap-8  ">
            <CarouselPrevious className="md:ml-2" />
            <CarouselNext className="md:mr-2" />
          </div>
        </Carousel>
      </div>
    </>
  );
}
