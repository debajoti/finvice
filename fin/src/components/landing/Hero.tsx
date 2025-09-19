function Hero() {
  return (
    <section className="bg-teal-800 text-white py-20">
      <div className="container mx-auto text-center">
      <div className="mb-4 text-9xl font-bold">
       finvice
      </div>
        <h1 className=" mt-20 text-4xl md:text-5xl font-bold mb-4">
          Welcome to finvice
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Analyze financial stocks with cutting-edge AI and prompt engineering.
        </p>
        <div className="space-x-4">
          <a
            href="/signin"
            className="bg-white text-neutral-800 px-6 py-3 rounded hover:bg-neutral-500 hover:text-white"
          >
            Get Started
          </a>
          <a
            href="/#about"
            className="bg-transparent border-2 border-white text-white px-6 py-3 rounded hover:bg-white hover:text-teal-800"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
