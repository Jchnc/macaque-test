const ClientsSection = ({
  title = "Our Clients",
  subtitle = "We have been working with some Fortune 500+ clients",
  logos = [
    "/images/logo1.svg",
    "/images/logo2.svg",
    "/images/logo3.svg",
    "/images/logo4.svg",
    "/images/logo5.svg",
    "/images/logo6.svg",
    "/images/logo7.svg",
  ],
}) => {
  return (
    <section className="w-full bg-mc-neutral-700 py-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-mc-neutral-200">
          {title}
        </h2>
        <p className="mt-3 text-mc-neutral-300 text-sm md:text-base">{subtitle}</p>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-10 md:gap-16">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center opacity-70 hover:opacity-100 transition cursor-pointer"
            >
              <img
                src={logo}
                alt={`client-${index}`}
                className="h-10 md:h-12 object-contain grayscale hover:grayscale-0 transition"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
