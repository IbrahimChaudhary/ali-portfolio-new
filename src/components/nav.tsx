import { Button } from "./ui/button";

export default function Nav() {
  return (
    <>
      <div className=" hidden lg:flex bg-black  justify-around items-center">
        <div className="w-[50%] flex items-center justify-between">
          <img  className="w-[20%]" src="/ali portfolio-logo.png" alt="" />
        <div className="flex gap-10 ">
          <div>Home</div>
          <div>Case Study</div>
          <div>Portfolio</div>
        </div>
        </div>
        <Button> Up Work </Button>
      </div>
    </>
  );
}
