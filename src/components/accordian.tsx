import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
  
  export function AccordionDemo() {
    return (
      <Accordion type="single" collapsible className="w-[70%] text-left self-center md:w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger>My Vision</AccordionTrigger>
          <AccordionContent className="leading-6">
          To inspire and transform businesses with innovative designs and strategic digital marketing. I envision a world where every business, regardless of its size, has access to exceptional design and marketing solutions that help them thrive. By merging creativity with functionality, I aim to create experiences that not only look good but also drive results and foster growth.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>My Mission</AccordionTrigger>
          <AccordionContent className="leading-6">
          To deliver top-notch designs and digital solutions that make brands shine. My mission is to understand the unique needs of each client and provide customized solutions that align with their goals. 
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>My Goal</AccordionTrigger>
          <AccordionContent className="leading-6">
          To be a leading force in graphic design, UI/UX, digital marketing, and WordPress development, creating impactful, lasting impressions. My goal is to leave a mark in the digital world by consistently delivering high-quality work that speaks for itself. I aim to empower businesses to reach their full potential through innovative design and strategic marketing
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    )
  }
  