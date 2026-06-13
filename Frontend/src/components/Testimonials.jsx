function Testimonials() {
  const reviews = [
    {
      name: "Priya M.",
      text: "My son loved building robots and learning AI."
    },
    {
      name: "Rahul K.",
      text: "Very engaging and easy for kids to understand."
    },
    {
      name: "Anita S.",
      text: "Excellent workshop with practical activities."
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-pink-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-4">
          What Parents Say
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Feedback from happy parents.
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-3xl shadow-lg"
            >
              <div className="text-yellow-500 text-xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-700">
                "{review.text}"
              </p>

              <p className="mt-4 font-bold">
                {review.name}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;    