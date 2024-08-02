import { Button } from "./ui/button";

export default function Nav() {
  return (
    <>
      <div className=" hidden lg:flex bg-black  justify-between items-center mt-6">

          <img  className="w-[8%]" src="/personal/ali portfolio-logo.png" alt="" />

        <div className="flex gap-10 ">
          <div>Home</div>
          <div>Case Study</div>
          <div>Portfolio</div>
        </div>
        <Button className="bg-green-600">Visit Up-Work </Button>
      </div>
    </>
  );
}
