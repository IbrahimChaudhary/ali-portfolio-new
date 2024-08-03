import React from "react";
import { UrlObject } from "url";

export type skillCardType = {
  time: string;
  post: string;
  company: string;
  description?: string;
};
export type skillPercentageType = {
  skill: string;
  percent: number;
};
export type servicesCardType = {
  icon: React.ReactNode;
  heading: string;
  description: string;
};
export type portfolioCradType = {
  img: string;
};
export type testimonialsTypes = {
  message: string;
  img: string;
  name: string;
  designation: string;
};
export type navLinksTypes = {
  title: string;
  link: string ;
};
export type directionCardTypes ={
  img: string;
  head: string;
}

// export type tickerType={
//   val:number;
// }

export type caseStudyTypes ={
  id:number;
  bannerImg: string;
  resultImage?:string;
  headings:{
    title:string;
    description?:{
      simple?:string;
      bold?:string;
      bullet?:string[]
    }
    subHeadings?:{
      title:string
      description?:{
        simple?:string;
        bold?:string;
        bullet?:string[]
      }
    }[]


  }[]
}
