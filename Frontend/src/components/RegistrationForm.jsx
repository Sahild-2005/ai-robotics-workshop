import { useState } from "react";
import axios from "axios";

function RegistrationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!name.trim()) {
      setMessage("Please enter your name");
      setIsSuccess(false);
      return;
    }

    if (!email.includes("@")) {
      setMessage("Please enter a valid email");
      setIsSuccess(false);
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      setMessage("Phone number must be exactly 10 digits");
      setIsSuccess(false);
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post(
        "https://ai-robotics-workshop-674d.onrender.com/api/enquiry",
        {
          name,
          email,
          phone,
        }
      );

      setMessage(response.data.message);
      setIsSuccess(true);

      // Clear form
      setName("");
      setEmail("");
      setPhone("");
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="register"
      className="py-20 px-6 bg-gradient-to-r from-blue-50 to-purple-50"
    >
      <div className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-2xl">

        <h2 className="text-3xl font-bold text-center mb-2">
          🚀 Reserve Your Seat
        </h2>

        <p className="text-center text-gray-600 mb-8">
          Register for the AI & Robotics Summer Workshop
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Enter Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-3 mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <input
            type="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-3 mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <input
            type="tel"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border p-3 mb-6 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition disabled:bg-gray-400"
          >
            {loading ? "Submitting..." : "🚀 Enroll Now"}
          </button>

          {message && (
            <p
              className={`text-center mt-4 font-semibold ${
                isSuccess ? "text-green-600" : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}

        </form>

      </div>
    </section>
  );
}

export default RegistrationForm;