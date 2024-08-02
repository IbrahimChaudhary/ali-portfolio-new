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
          description="I excel in graphic design, UI/UX design, digital marketing, and  development. My diverse skill set allows me to create visually appealing designs, intuitive user interfaces, and effective marketing strategies. With a passion for creativity and a commitment to excellence, I deliver impactful solutions that drive results."
          subheading="I am skilled and experienced"
          heading="MY SKILLS"
          
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ">
          {skillCardData.map((skillCard: skillCardType) => {
            return (
              <MySkillsCard
                company={skillCard.company}
          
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
          description="I offer expert graphic design, UI/UX design, digital marketing, and WordPress development. My services are tailored to meet your unique needs, ensuring high-quality results and customer satisfaction. Let me help you achieve your goals with creative and effective solutions."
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
          description="Explore my portfolio to see a collection of my recent projects. From innovative web designs to impactful branding and effective digital marketing campaigns, each project showcases my commitment to creativity and excellence. "
          subheading="The projects I've been working on.
"
        />
        <WorkCarousel />
        <Contact/>
        <SectionStarter
          heading="FEEDBACK"
          description="Here’s what my clients have to say about my work. Their positive feedback and success stories reflect my dedication to delivering top-quality design and digital solutions."
          subheading="Feedback from my clients."
        />
        <TestimonialCarousel />
        <Footer />
      </div>
    </>
  );
}
