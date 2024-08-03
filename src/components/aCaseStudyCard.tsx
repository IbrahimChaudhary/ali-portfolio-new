import React from 'react';
import { caseStudyTypes } from "@/types/all-types";

type CaseStudyProps = {
  data: caseStudyTypes;
};

export default function CaseStudy({ data }: CaseStudyProps) {
  return (
    <div className="rounded-lg shadow-lg bg-black text-white">
      <h1 className="text-center font-bold my-12 text-5xl">CASE STUDY {data.id}</h1>
      <div className="banner mb-6">
        <img src={data.bannerImg} alt={`Banner ${data.id}`} className="w-full h-auto rounded-md" />
      </div>
      <div className="content">
        {data.headings.map((heading, index) => (
          <div key={index} className="heading-section mb-6 border-b-[1px] border-white">
            <div className="block md:flex justify-between items-center">
              <h2 className="text-2xl font-bold w-full ">{heading.title}</h2>
              {heading.description && (
                <div className={`description w-full md:w-[50%] p-6 ${heading.description.simple ? 'border-l-[1px] border-white' : ''}`}>
                  {heading.description.simple && <p>{heading.description.simple}</p>}
                  {heading.description.bold && <p className="font-semibold mb-4">{heading.description.bold}</p>}
                </div>
              )}
              {heading.description && heading.description.bullet && (
                <div className="bullet-list flex w-full md:w-[78%]">
                  <ul className="list-disc -mt-3 md:-mt-0 list-outside ml-4">
                    {heading.description.bullet.map((item, idx) => (
                      <li key={idx} className="mb-3 ">{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {heading.subHeadings && heading.subHeadings.map((subHeading, subIndex) => (
              <div key={subIndex} className="sub-heading-section pl-4 border-l-2 border-gray-200">
                <div className="block md:flex items-center my-6 w-full md:w-[120%]">
                  <h3 className="text-xl font-semibold mb-2 w-full md:w-1/4">{subHeading.title}</h3>
                  <div className="w-full md:w-3/4">
                    {subHeading.description && (
                      <div className="description">
                        {subHeading.description.simple && <p className="mb-2">{subHeading.description.simple}</p>}
                        {subHeading.description.bold && <p className="font-semibold mb-2">{subHeading.description.bold}</p>}
                      </div>
                    )}
                    {subHeading.description && subHeading.description.bullet && (
                      <div className="bullet-list mt-4 ">
                        <ul className={`list-disc list-outside ml-0 md:ml-[40%] border-none w-full md:w-[70%]  p-6 ${subHeading.description.simple ? 'border-none' : 'border-l-[1px]'}`}>
                          {subHeading.description.bullet.map((item, subIdx) => (
                            <li key={subIdx} className="mb-1">{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      {data.resultImage && (
        <div className="result-image mt-6">
          <img src={data.resultImage} alt={`Result ${data.id}`} className="w-full h-auto rounded-md" />
        </div>
      )}
    </div>
  );
}
