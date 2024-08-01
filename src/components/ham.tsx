import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/data/nav-links";
import { navLinksTypes } from "@/types/all-types";
import Link from "next/link";

export default function Ham() {
  return (
    <div className="flex lg:hidden py-4 w-full justify-between items-center ">
      <Link
        href="/"
        className="line-through font-bold text-xl text-neutral-400 hover:text-white transition-all ease-linear hover:scale-105"
      >
        Ali Khan
      </Link>
      <Sheet>
        <SheetTrigger asChild>
          <Menu className="cursor-pointer h-6 w-6" />
        </SheetTrigger>
        <SheetContent
          side="left"
          className="w-[90%] bg-background border-none flex flex-col gap-2  text-lg font-semibold pt-16"
        >
          {navLinks.map((navLink: navLinksTypes) => {
            return (
              <Link
                className="text-neutral-400 hover:text-white transition-all ease-linear"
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
