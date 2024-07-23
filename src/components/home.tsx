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
import { skillCardData } from "@/app/data/skills-card-data";
import {
  servicesCardType,
  skillCardType,
  skillPercentageType,
} from "@/app/types/all-types";
import { nanoid } from "nanoid";
import { skillPercentageData } from "@/app/data/skills-percentage-data";
import { servicesCardData } from "@/app/data/services-card-data";
import { TestimonilaCarousel } from "./testimonial-carousel";
import { WorkCarousel } from "./work-carousel";
import AOS from "aos";
import "aos/dist/aos.css"; 

export default function Home() {
  AOS.init();
  return (
    <>
      <div data-aos="fade-in">
        <Nav />
        <Ham />
        <Hero />
        <Aboutus />
        <SectionStarter
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean mollis pharetra mauris, id egestas enim vulputate vel. "
          subheading="I am skilled and experienced"
          heading="MY SKILLS"
        />
        <div>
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
        <div>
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
        <div>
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
          heading="MY SERVICES"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean mollis pharetra mauris, id egestas enim vulputate vel. "
          subheading="I provide the best service for you."
        />
        <WorkCarousel />
        <Contact />
        <SectionStarter
          heading="MY SERVICES"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent rhoncus lectus nisi, volutpat volutpat ex euismod sit amet. Aenean mollis pharetra mauris, id egestas enim vulputate vel. "
          subheading="I provide the best service for you."
        />
        <TestimonilaCarousel />
        <Footer />
      </div>
    </>
  );
}
