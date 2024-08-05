import React from 'react';
import { caseStudyTypes } from "@/types/all-types";
import NumberTickerDemo from './numberTicker';

type CaseStudyProps = {
  data: caseStudyTypes;
};

export default function CaseStudy({ data }: CaseStudyProps) {
  const lastHeading = data.headings[data.headings.length - 1];
  const showResultsInMainContent = lastHeading.title !== "Results — I Achieved";

  return (
    <div className="rounded-lg shadow-lg bg-black text-white">
      <h1 className="font-bold text-4xl md:text-5xl text-center my-9">CASE STUDY {data.id}</h1>
      <div className="relative mb-12">
        <img src={data.bannerImg} alt={`Banner ${data.id}`} className="w-full h-auto rounded-md opacity-70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black bg-opacity-50">
          {data.headings.length > 0 && (
            <h2 className="text-3xl md:text-7xl font-semibold">{data.headings[0].title}</h2>
          )}
        </div>
      </div>
      <div className="content px-6 ">
        {data.headings.slice(0, -1).map((heading, index) => (
          <div key={index} className="heading-section mb-6 border-b-[1px] border-white pb-4">
            <div className="block md:flex justify-between items-center ">
              {index > 0 && (
                <h2 className="text-2xl font-bold w-full mb-2">{heading.title}</h2>
              )}
              {heading.description && (
                <div className="description w-full p-6">
                  {heading.description.simple && <p>{heading.description.simple}</p>}
                  {heading.description.bold && <p className="font-semibold mb-4">{heading.description.bold}</p>}
                </div>
              )}
            </div>
            {heading.description && heading.description.bullet && (
              <div className="bullet-list flex w-full md:w-[75%] mt-4 ">
                <ul className="list-disc -mt-3 md:-mt-0 list-outside ml-4">
                  {heading.description.bullet.map((item, idx) => (
                    <li key={idx} className="mb-3">{item}</li>
                  ))}
                </ul>
              </div>
            )}
            {heading.subHeadings && heading.subHeadings.map((subHeading, subIndex) => (
              <div key={subIndex} className="sub-heading-section pl-4 border-gray-200 mt-4 border-t-[1px]">
                <div className="block md:flex items-center my-6 w-full md:w-[120%] ">
                  <h3 className="text-xl font-semibold mb-2 w-full md:w-1/4">{subHeading.title}</h3>
                  <div className="w-full md:w-3/4 ">
                    {subHeading.description && (
                      <div className="description">
                        {subHeading.description.simple && <p className="mb-2">{subHeading.description.simple}</p>}
                        {subHeading.description.bold && <p className="font-semibold mb-2">{subHeading.description.bold}</p>}
                      </div>
                    )}
                    {subHeading.description && subHeading.description.bullet && (
                      <div className="bullet-list mt-4 ">
                        <ul className="list-disc list-outside ml-0 md:ml-[39.5%] border-none w-full md:w-[45%] p-6">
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
        {showResultsInMainContent && lastHeading && (
          <div className="heading-section mb-6 border-b-[1px] border-white pb-4">
            <div className="block md:flex justify-between items-center">
              <h2 className="text-2xl font-bold w-full mb-2">{lastHeading.title}</h2>
              <div className="description w-full p-6">
                <ul className="list-disc list-outside ml-4">
                  {lastHeading.description?.bullet?.map((item, idx) => (
                    <li key={idx} className="mb-3">{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
      {data.resultImage && (
        <div className="result-image mt-6">
          <img src={data.resultImage} alt={`Result ${data.id}`} className="w-full h-auto rounded-md" />
        </div>
      )}

      <div className="result-section">
        {data.headings[data.headings.length - 1] && (
          <div className="heading-section mb-6 border-b-[1px] border-white pb-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold w-full mb-2 mt-16">{data.headings[data.headings.length - 1].title}</h2>
              <div className="description w-full p-6">
                <div className="flex md:flex-row flex-col justify-around items-center">
                  <div className="text-center">
                    <NumberTickerDemo value={1000} />
                    <div className='my-6'>Subscribers in 1st Month</div>
                  </div>
                  <div className="text-center">
                    <NumberTickerDemo value={2500} />
                    <div className='my-6'>Subscribers in 2nd Month</div>
                  </div>
                  <div className="text-center">
                    <NumberTickerDemo value={3000} />
                    <div className='my-6'>Subscribers in 3rd Month</div>
                  </div>
                  <div className="text-center">
                    <NumberTickerDemo value={5000} />
                    <div className='my-6'>Subscribers in 4th Month</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
