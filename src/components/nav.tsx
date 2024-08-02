import { Button } from "./ui/button";
import Link from "next/link";
export default function Nav() {
  return (
    <>
      <div className=" hidden lg:flex bg-black  justify-between items-center mt-6">

          <img  className="w-[8%]" src="/personal/ali portfolio-logo.png" alt="" />

        <div className="flex gap-10 ">
          <div>Home</div>
          <div>Case Study</div>
          <Link href={"/portfolio"}> <div>Portfolio</div> </Link>
        </div>
        <Link href={"https://www.upwork.com/freelancers/alikhan852"}>
        <Button className="bg-green-600 hover:bg-opacity-55 hover:bg-green-600">Visit Up-Work </Button>
        </Link>
      </div>
    </>
  );
}
