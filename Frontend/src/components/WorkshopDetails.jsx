function WorkshopDetails() {
  const details = [
    {
      title: "Age Group",
      value: "8–14 Years",
      icon: "🧒",
      color: "bg-yellow-100",
    },
    {
      title: "Duration",
      value: "4 Weeks",
      icon: "⏳",
      color: "bg-blue-100",
    },
    {
      title: "Mode",
      value: "Online",
      icon: "💻",
      color: "bg-green-100",
    },
    {
      title: "Fee",
      value: "₹2,999",
      icon: "💰",
      color: "bg-pink-100",
    },
    {
      title: "Start Date",
      value: "15 July 2026",
      icon: "📅",
      color: "bg-purple-100",
    },
  ];

  return (
    <section id="workshop" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          Workshop Details
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Everything you need to know about the workshop
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">

          {details.map((item, index) => (
            <div
              key={index}
              className={`
                ${item.color}
                rounded-3xl
                p-6
                text-center
                shadow-lg
                hover:shadow-2xl
                hover:scale-105
                transition-all
                duration-300
                cursor-pointer
              `}
            >
              <div className="text-5xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-800">
                {item.title}
              </h3>

              <p className="mt-2 text-gray-700 font-medium">
                {item.value}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default WorkshopDetails;