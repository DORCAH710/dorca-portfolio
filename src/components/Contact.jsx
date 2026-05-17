import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    const res = await fetch("https://formspree.io/f/meedjpzp", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });

    setLoading(false);

    if (res.ok) {
      setStatus("Message sent successfully 🚀");
      e.target.reset();
    } else {
      setStatus("Failed to send message ❌");
    }
  };

  return (
    <section id="contact" className="px-6 md:px-16 py-24">
      <h2 className="text-4xl font-bold text-purple-400 text-center mb-10">
        Contact Me
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

        {/* LEFT INFO */}
        <div className="space-y-5 text-gray-300 text-lg">
          <p>📞 +254 743 379 269</p>

          <p>
            💻 GitHub:{" "}
            <a
              href="https://github.com/DORCAH710"
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              DORCAH710
            </a>
          </p>

          <p>
            🔗 LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/dorca-magembe-aa5b85378"
              target="_blank"
              className="text-purple-400 hover:underline"
            >
              Dorca Magembe
            </a>
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#0b1023] border border-purple-900 p-8 rounded-2xl space-y-4"
        >
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            className="w-full p-3 bg-black/40 border border-purple-900 rounded"
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            className="w-full p-3 bg-black/40 border border-purple-900 rounded"
            required
          />

          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            className="w-full p-3 bg-black/40 border border-purple-900 rounded"
            required
          />

          <button
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-3 rounded-xl"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p className="text-center text-sm text-gray-300 mt-3">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}