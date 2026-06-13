function WhyJoin() {
  const features = [
    {
      emoji: "🤖",
      title: "Build Real Robots",
      desc: "Learn robotics by building exciting projects."
    },
    {
      emoji: "🧠",
      title: "Learn AI Basics",
      desc: "Understand Artificial Intelligence in a fun way."
    },
    {
      emoji: "🎮",
      title: "Interactive Activities",
      desc: "Hands-on learning through games and challenges."
    },
    {
      emoji: "🏆",
      title: "Certificate Included",
      desc: "Receive a completion certificate."
    }
  ];

  return (
    <section id="whyjoin" className="py-20 bg-purple-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-4">
          Why Join This Workshop?
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Fun, engaging and future-ready learning experience.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-lg hover:scale-105 transition duration-300 text-center"
            >
              <div className="text-6xl mb-4">
                {item.emoji}
              </div>

              <h3 className="font-bold text-xl mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyJoin;