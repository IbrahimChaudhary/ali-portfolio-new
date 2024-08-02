import React from 'react'
import PortfolioGrid from '@/components/portfolioCards'
import Nav from '@/components/nav'
import Ham from '@/components/ham'
import Footer from '@/components/footer'

export default function Portfolio() {
  return (
    <div className="w-full max-w-[1370px] min-w-[300px]  ">
    <Nav />
    <Ham />
    <PortfolioGrid/>
    <Footer/>

    </div>
  )
}
