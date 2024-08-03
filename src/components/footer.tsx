import { FacebookIcon ,TwitterIcon , InstagramIcon , LinkedinIcon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-8 mt-6">
      <div className="container mx-auto text-center">
        <div className="mb-4">
          <h1 className="text-4xl font-bold">ALI KHAN</h1>
          <p className="mt-2">Ali is a versatile digital professional with expertise in graphic design, UI/UX, digital marketing, and development..</p>
        </div>
        <nav className="mb-4">
          <ul className="flex justify-center space-x-6">
            <li><a href="/" className="hover:text-gray-400">Home</a></li>
            <li><a href="/portfolio" className="hover:text-gray-400">Portfolio</a></li>
            <li><a href="/caseStudy" className="hover:text-gray-400">Case Study</a></li>
          </ul>
        </nav>
        
      </div>
    </footer>
  );
}
