import Home from "@/components/home";
import Head from "next/head";

export const metadata = {
  title: "ALI's Portfolio",
  description: "Explore the portfolio of Ali Khan, a professional in graphic design, UI/UX design, digital marketing, and development.",
  keywords: "Ali Khan, portfolio, graphic design, UI/UX design, digital marketing, development",
  viewport: "width=device-width, initial-scale=1.0",
};

export default function LandingPage() {
  return (
    <>
      
      <Home />
    </>
  );
}
