import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/data/nav-links";
import { navLinksTypes } from "@/types/all-types";
import { Button } from "./ui/button";
import Link from "next/link";

export default function Ham() {
  return (
    <div className="flex lg:hidden py-4 w-full justify-between items-center">
       <div className="w-[40%] mr-5">
        <Link href={"/"} > <img  className="w-full" src="/personal/ali portfolio-logo.png" alt="" /></Link>
        </div>
      <Link href={"https://www.upwork.com/freelancers/alikhan852"} className="w-[50%] ml-5">
        <Button className="bg-green-600 hover:bg-opacity-55 hover:bg-green-600 ">Up Work </Button>
        </Link>
      <Sheet>
        <SheetTrigger asChild>
          <Menu className="cursor-pointer" size={29} />
        </SheetTrigger>
        <SheetContent
          side="left"
          className="w-full bg-background border-none flex flex-col gap-2 font-semibold pt-16 text-3xl h-[46%]"
        >
          {navLinks.map((navLink: navLinksTypes) => {
            return (
              <a
                 // Adding a key prop is necessary for mapping elements
                className="text-neutral-400 my-3 hover:text-white transition-all ease-linear"
                href={navLink.link}
              >
                {navLink.title}
              </a>
            );
          })}
        </SheetContent>
      </Sheet>
    </div>
  );
}
