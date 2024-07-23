export default function Nav() {
  return (
    <>
      <div className=" hidden lg:flex  bg-red-400 justify-around">
        <div>ali jaddon</div>
        <div className="flex gap-10">
          <div>About</div>
          <div>Skills</div>
          <div>Services</div>
          <div>Work</div>
          <div>Contact</div>
        </div>
        <button>download CV</button>
      </div>
    </>
  );
}
