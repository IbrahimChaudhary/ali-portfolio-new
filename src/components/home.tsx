"use client";

import Nav from "./nav";
import Ham from "./ham";
import Hero from "./hero";
import Aboutus from "./about-us";
import SectionStarter from "./section-starter";
import MySkillsCard from "./my-skills-card";
import SkillPercentage from "./skill-percentage";
import ServicesCard from "./services-cared";
import { WorkMarquee } from "./work-marquee";
import Contact from "./contact";
import Footer from "./footer";
import { skillCardData } from "@/data/skills-card-data";
import {
  servicesCardType,
  skillCardType,
  skillPercentageType,
} from "@/types/all-types";
import { nanoid } from "nanoid";
import { skillPercentageData } from "@/data/skills-percentage-data";
import { servicesCardData } from "@/data/services-card-data";
import { TestimonialCarousel } from "./testimonial-carousel";
import { WorkCarousel } from "./work-carousel";

export default function Home() {
  return (
    <>
      <div className="w-full max-w-[1370px] min-w-[300px] px-3 ">
        <Nav />
        <Ham />
        <Hero />
        <Aboutus />
        <SectionStarter
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean mollis pharetra mauris, id egestas enim vulputate vel. "
          subheading="I am skilled and experienced"
          heading="MY SKILLS"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ">
          {skillCardData.map((skillCard: skillCardType) => {
            return (
              <MySkillsCard
                company={skillCard.company}
                description={skillCard.description}
                post={skillCard.post}
                time={skillCard.time}
                key={nanoid()}
              />
            );
          })}
        </div>
        <div className="grid grid-col-1 md:grid-cols-2 my-12 gap-7">
          {skillPercentageData.map((skillPercentage: skillPercentageType) => {
            return (
              <SkillPercentage
                percent={skillPercentage.percent}
                skill={skillPercentage.skill}
                key={nanoid()}
              />
            );
          })}
        </div>
        <SectionStarter
          heading="MY SERVICES"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean mollis pharetra mauris, id egestas enim vulputate vel. "
          subheading="I provide the best service for you."
        />
        <div className="grid grid-col-1 md:grid-cols-2 my-12 gap-7">
          {servicesCardData.map((servricesCard: servicesCardType) => {
            return (
              <ServicesCard
                description={servricesCard.description}
                heading={servricesCard.heading}
                icon={servricesCard.icon}
                key={nanoid()}
              />
            );
          })}
        </div>
        <SectionStarter
          heading="MY WORK"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean mollis pharetra mauris, id egestas enim vulputate vel. "
          subheading="The projects I've been working on.
"
        />
        <WorkCarousel />
        {/* <Contact /> */}
        <SectionStarter
          heading="TESTIMONIALS"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean mollis pharetra mauris, id egestas enim vulputate vel. "
          subheading="Feedback from my clients."
        />
        <TestimonialCarousel />
        <Footer />
      </div>
    </>
  );
}
