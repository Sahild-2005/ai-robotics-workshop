function Navbar() {

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 text-white sticky top-0 z-50 shadow-lg">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="text-3xl font-bold cursor-pointer">
          🤖 RoboGenius
        </div>

        <ul className="hidden md:flex gap-8 font-medium">

          <li
            onClick={() => scrollToSection("workshop")}
            className="cursor-pointer hover:text-yellow-200 transition"
          >
            Workshop
          </li>

          <li
            onClick={() => scrollToSection("learning")}
            className="cursor-pointer hover:text-yellow-200 transition"
          >
            Learning
          </li>

          <li
            onClick={() => scrollToSection("faq")}
            className="cursor-pointer hover:text-yellow-200 transition"
          >
            FAQ
          </li>

          <li
            onClick={() => scrollToSection("contact")}
            className="cursor-pointer hover:text-yellow-200 transition"
          >
            Contact
          </li>

        </ul>

        <button
          onClick={() => scrollToSection("register")}
          className="bg-white text-purple-600 px-5 py-2 rounded-full font-semibold hover:scale-105 transition duration-300"
        >
          🚀 Enroll Now
        </button>

      </div>

    </nav>
  );
}

export default Navbar;