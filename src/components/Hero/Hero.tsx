import Button from "../Button/Button";

function Hero() {
  return (
    <section className="bg-mc-neutral-600 min-h-[480px] flex items-center relative">
      <div className="flex mx-auto justify-between w-full container py-[40px]">
        <div className="flex flex-col gap-6 justify-center">
          <h1 className="text-6xl max-w-160 font-semibold text-mc-neutral-200">
            Lessons and insights{" "}
            <span className="text-mc-primary font-bold">from 8 years</span>
          </h1>

          <p className="text-mc-neutral-300 font-normal">
            Where to grow your business as a photographer: site or social media?
          </p>

          <Button className="max-w-[90px]">Register</Button>
        </div>

        <img
          src="/images/hero.svg"
          alt="Hero Image"
          className="size-90"
        />
      </div>

      {/* dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-mc-primary cursor-pointer"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-mc-primary-900 cursor-pointer"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-mc-primary-900 cursor-pointer"></span>
      </div>
    </section>
  );
}

export default Hero;