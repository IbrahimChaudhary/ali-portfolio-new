import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/data/nav-links";
import { navLinksTypes } from "@/types/all-types";
import Link from "next/link";

export default function Ham() {
  return (
    <div className="flex lg:hidden py-4 w-full justify-between items-center ">
      <img className="w-[29%]" src="/personal/ali portfolio-logo.png" alt="Ali Khan Logo" />
      <Sheet>
        <SheetTrigger asChild>
          <Menu className="cursor-pointer" size={40} />
        </SheetTrigger>
        <SheetContent
          side="left"
          className="w-[90%] bg-background border-none flex flex-col gap-2 font-semibold pt-16 text-3xl h-[40%]"
        >
          {navLinks.map((navLink: navLinksTypes) => {
            return (
              <Link
                 // Adding a key prop is necessary for mapping elements
                className="text-neutral-400 my-9 hover:text-white transition-all ease-linear"
                href={navLink.link}
              >
                {navLink.title}
              </Link>
            );
          })}
        </SheetContent>
      </Sheet>
    </div>
  );
}
