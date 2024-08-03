import React from 'react'
import Nav from '@/components/nav'
import Ham from '@/components/ham'
import Footer from '@/components/footer'
import { ThreeDCardDemo } from '@/components/caseStudyCard'

export default  function Casestudy() {
  return (
    
    <div className="w-full max-w-[1370px] min-w-[300px] px-3 ">
        <Nav />
        <Ham />

        <ThreeDCardDemo/>


        <Footer/>
    </div>
  )
}

