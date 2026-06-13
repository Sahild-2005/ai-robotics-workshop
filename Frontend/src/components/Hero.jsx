function Hero() {
  return (
    <section className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Side */}
          <div>

            <span className="bg-white text-purple-600 px-4 py-2 rounded-full font-bold">
              🚀 Summer 2026 Workshop
            </span>

            <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
              AI & Robotics
              <br />
              Summer Workshop
            </h1>

            <p className="text-xl mt-6">
              Build robots, explore Artificial Intelligence,
              and create exciting projects while having fun.
            </p>

            <div className="flex gap-4 flex-wrap mt-8">

              <div className="bg-white/20 px-4 py-2 rounded-full">
                👦 Ages 8–14
              </div>

              <div className="bg-white/20 px-4 py-2 rounded-full">
                ⏳ 4 Weeks
              </div>

              <div className="bg-white/20 px-4 py-2 rounded-full">
                💻 Online
              </div>

            </div>

            <button
              onClick={() =>
                document.getElementById("register")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 bg-white text-purple-600 px-8 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition"
            >
              🚀 Enroll Now
            </button>

          </div>

          {/* Right Side */}
          <div className="flex justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
              alt="Robot"
              className="w-80 md:w-96"
            />
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;