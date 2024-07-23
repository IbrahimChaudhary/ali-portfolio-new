import * as React from "react";
import { testimonialsData } from "@/app/data/testimonials-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import TestimonialCard from "./testimonial-card";
// import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { testimonialsTypes } from "@/app/types/all-types";
import { nanoid } from "nanoid";

export function TestimonilaCarousel() {
  return (
    <div className="flex w-full justify-center items-center">
      <Carousel className="w-[90%] bg-red-500 flex justify-center items-center  ">
        <CarouselContent className="flex justify-center items-center">
          {testimonialsData.map((testimonial: testimonialsTypes) => (
            <CarouselItem key={nanoid()}>
              <TestimonialCard
                designation={testimonial.designation}
                img={testimonial.img}
                message={testimonial.message}
                name={testimonial.name}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext />
        <CarouselPrevious />
      </Carousel>
    </div>
  );
}
