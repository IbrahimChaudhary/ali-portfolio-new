import { Button } from "./ui/button";
import Link from "next/link";
export default function Nav() {
  return (
    <>
      <div className=" hidden lg:flex bg-black  justify-between items-center mt-6">

        <div className="w-[12%]">
        <Link href={"/"} > <img  className="w-full" src="/personal/ali portfolio-logo.png" alt="" /></Link>
        </div>

        <div className="flex gap-10 justify-center w-full">
          <Link href={"/"}> <div>Home</div> </Link>
          <Link href={"/caseStudy"}> <div>Case Study</div> </Link>
          <Link href={"/portfolio"}> <div>Portfolio</div> </Link>
        </div>

        <div className="">
        <Link href={"https://www.upwork.com/freelancers/alikhan852"}>
        <Button className="bg-green-600 hover:bg-opacity-55 hover:bg-green-600">Visit Up-Work </Button>
        </Link>
        </div>
      </div>
    </>
  );
}
