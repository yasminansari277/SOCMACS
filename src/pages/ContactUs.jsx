import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactUs() {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_df8iyf9",
        "template_z5xbayp",
        form.current,
        "lLL6OubXVBiOnm3-O"
      )
      .then(
        () => {
          alert("Message sent successfully.");
          form.current.reset();
          setLoading(false);
        },
        (error) => {
          alert("Error: " + error.text);
          setLoading(false);
        }
      );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Contact <span className="text-blue-600">Us</span>
      </h1>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
            <FaPhoneAlt className="text-blue-600 text-xl" />
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="text-gray-600">+91 9860469296</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
            <FaEnvelope className="text-blue-600 text-xl" />
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-gray-600">support@nextscholar.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition">
            <FaMapMarkerAlt className="text-blue-600 text-xl" />
            <div>
              <h3 className="font-semibold">Location</h3>
              <p className="text-gray-600">Pune, India</p>
            </div>
          </div>
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="bg-white p-6 rounded-2xl shadow space-y-5"
        >
          <div>
            <label className="block mb-1 text-sm font-medium">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Message</label>
            <textarea
              rows="4"
              name="message"
              placeholder="Write your message..."
              required
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
