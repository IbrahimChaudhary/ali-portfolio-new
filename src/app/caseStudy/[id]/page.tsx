import React from 'react';
import Nav from '@/components/nav';
import Ham from '@/components/ham';
import Footer from '@/components/footer';
import CaseStudy from '@/components/aCaseStudyCard';
import { caseStudyData } from '@/data/case-studies-data';
import Letstalk from '@/components/letsTalk';

export default function AcaseStudy({ params }: { params: { id: string } }) {
  const caseStudy = caseStudyData.find(cs => cs.id === parseInt(params.id));

  if (!caseStudy) {
    return <div>Case study not found</div>;
  }

  return (
    <div className="w-full max-w-[1370px] min-w-[300px] px-3 ">
      <Nav />
      <Ham />
      <CaseStudy data={caseStudy} />
      <Letstalk/>

      <Footer />
    </div>
  );
}
