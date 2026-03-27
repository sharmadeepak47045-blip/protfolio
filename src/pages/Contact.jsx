import { useState } from "react";

const Contact = () => {

  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value,
    };

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Message sent ✅");
        e.target.reset();
      } else {
        alert("Failed ❌");
      }
    } catch (error) {
      console.log(error);
      alert("Server Error ❌");
    }

    setLoading(false);
  };

  return (
    <div
      id="contact"
      className="min-h-screen px-6 md:px-16 py-16 text-white bg-[radial-gradient(circle_at_center,_#ff0080_0%,_#0f0c29_70%)]"
    >
      {/* Heading */}
      <h1 className="text-3xl md:text-5xl font-bold text-center mb-6">
        Contact Me
      </h1>

      <p className="text-center text-white/60 mb-12">
        Feel free to reach out for opportunities or collaboration
      </p>

      {/* Form */}
      <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-8">

        <form onSubmit={sendEmail} className="flex flex-col gap-6">

          {/* Name */}
          <input
            type="text"
            name="name"  // ✅ important
            placeholder="Your Name"
            required
            className="bg-transparent border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-pink-500"
          />

          {/* Email */}
          <input
            type="email"
            name="email" // ✅ important
            placeholder="Your Email"
            required
            className="bg-transparent border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-pink-500"
          />

          {/* Message */}
          <textarea
            name="message" // ✅ important
            rows="5"
            placeholder="Your Message"
            required
            className="bg-transparent border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-pink-500"
          ></textarea>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="bg-pink-500 hover:bg-pink-600 py-3 rounded-full font-medium transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>

      </div>
    </div>
  );
};

export default Contact;