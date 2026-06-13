import { FaCheckCircle } from "react-icons/fa";
function LearningOutcomes() {
  const outcomes = [
    "Understand AI fundamentals",
    "Learn robotics concepts",
    "Build simple robots",
    "Develop coding skills",
    "Create real-world projects",
  ];

  return (
    <section id="learning" className="py-12 px-6 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8">
        Learning Outcomes
      </h2>

      <ul className="max-w-2xl mx-auto space-y-4">
        {outcomes.map((item, index) => (
          <li
  key={index}
  className="bg-white p-4 rounded-lg shadow flex items-center gap-3"
>
  <FaCheckCircle />
  {item}
</li>
        ))}
      </ul>
    </section>
  );
}

export default LearningOutcomes;