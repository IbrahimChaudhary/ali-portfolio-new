import * as React from "react";
import { testimonialsData } from "@/data/testimonials-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect, useState } from "react";

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(
        (prevIndex: number) => (prevIndex + 1) % testimonialsData.length
      );
    }, 3500); // Change testimonial every 3 seconds

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="transition-all ease-linear w-full  flex justify-center items-center  bg-background text-white">
      <div className="w-full p-8  rounded shadow-lg">
        <p className=" italic text-3xl font-black">
          "{testimonialsData[currentIndex].message}"
        </p>
        <div className="flex justify-between items-center ">
          <p className="mt-4 text-right font-semibold flex justify-start gap-4">
            <Avatar>
              <AvatarImage src={testimonialsData[currentIndex].img} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-sm items-start ">
              <div>{testimonialsData[currentIndex].name}</div>
              <div className="text-neutral-500  ">
                {testimonialsData[currentIndex].designation}
              </div>
            </div>
          </p>
          <svg
            className="w-12 h-12 text-neutral-700 opacity-80 "
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 18 14"
          >
            <path d="M6 0H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3H2a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3h-1a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Z" />
          </svg>
        </div>
      </div>
    </div>

    // <div className="flex w-full justify-center items-center">
    //   <Carousel className="w-[90%]  flex justify-center items-center  ">
    //     <CarouselContent className="flex justify-center items-center">
    //       {testimonialsData.map((testimonial: testimonialsTypes) => (
    //         <CarouselItem key={nanoid()}>
    //           <TestimonialCard
    //             designation={testimonial.designation}
    //             img={testimonial.img}
    //             message={testimonial.message}
    //             name={testimonial.name}
    //           />
    //         </CarouselItem>
    //       ))}
    //     </CarouselContent>
    //     <CarouselNext />
    //     <CarouselPrevious />
    //   </Carousel>
    // </div>
  );
}
