import { useState } from "react";

function FAQ() {
  const faqs = [
    {
      question: "Who can join?",
      answer: "Children aged 8-14 years."
    },
    {
      question: "Do I need coding experience?",
      answer: "No prior experience is required."
    },
    {
      question: "Will recordings be provided?",
      answer: "Yes, recordings will be available."
    },
  ];

  const [active, setActive] = useState(null);

  return (
   <section id="faq" className="py-12 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">
        FAQs
      </h2>

      <div className="max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border rounded-lg mb-4"
          >
            <button
              onClick={() =>
                setActive(active === index ? null : index)
              }
              className="w-full text-left p-4 font-semibold"
            >
              {faq.question}
            </button>

            {active === index && (
              <div className="p-4 bg-gray-50">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;