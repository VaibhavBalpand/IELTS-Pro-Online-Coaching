import React, { useState } from "react";

// ------------------ Navbar ------------------
function Navbar() {
  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          IELTS Pro
        </h1>
        <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
          <li><a href="#home" className="hover:text-blue-600 transition">Home</a></li>
          <li><a href="#features" className="hover:text-blue-600 transition">Features</a></li>
          <li><a href="#testimonials" className="hover:text-blue-600 transition">Testimonials</a></li>
          <li><a href="#contactForm" className="hover:text-blue-600 transition">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

// ------------------ Hero ------------------
function Hero({ onOpenModal }) {
  return (
    <section id="home" className="bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 text-white">
      <div className="container mx-auto px-6 py-24 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-md animate-fadeIn">
            Unlock Your <br /> Dream IELTS Score
          </h1>
          <p className="text-lg text-gray-100">
            Expert coaching, AI-driven practice, and real test simulations.
          </p>
          <div className="flex space-x-4">
            <button
              onClick={() =>
                document.getElementById("features").scrollIntoView({ behavior: "smooth" })
              }
              className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition"
            >
              Get Started
            </button>
            <button
              onClick={onOpenModal}
              className="border-2 border-white px-6 py-3 rounded-full hover:bg-white hover:text-blue-600 transition"
            >
              Register & Join
            </button>
          </div>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0">
          <img
            src="https://img.freepik.com/free-vector/online-learning-illustration-concept_52683-63366.jpg"
            alt="IELTS"
            className="rounded-xl shadow-xl float-animation"
          />
        </div>
      </div>
    </section>
  );
}

// ------------------ Register Modal ------------------
function RegisterModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">Register / Login</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-md font-semibold hover:opacity-90 transition"
          >
            Submit
          </button>
        </form>
        <button
          onClick={onClose}
          className="mt-4 w-full py-2 border border-gray-400 rounded-md hover:bg-gray-100 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}

// ------------------ Feature Modal ------------------
function FeatureModal({ feature, onClose }) {
  if (!feature) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-8 w-96 text-center">
        <h2 className="text-2xl font-bold text-blue-600 mb-4">{feature.title}</h2>
        <p className="text-gray-700 mb-6">{feature.details}</p>
        <button
          onClick={onClose}
          className="mt-4 w-full py-2 border border-gray-400 rounded-md hover:bg-gray-100 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}

// ------------------ Features ------------------
function Features({ onOpenFeature }) {
  const features = [
    {
      icon: "🎤",
      title: "Speaking Practice",
      desc: "Daily mock interviews for fluency.",
      details:
        "Our Speaking Practice sessions simulate real IELTS interviews. You’ll receive instant AI feedback on pronunciation, grammar, and fluency.",
    },
    {
      icon: "📝",
      title: "Mock Tests",
      desc: "Simulate real exam conditions.",
      details:
        "Full-length mock tests designed like the actual IELTS exam. Get detailed score reports and improvement suggestions.",
    },
    {
      icon: "🤖",
      title: "AI Band Score",
      desc: "Instant AI-based band prediction.",
      details:
        "Upload your answers and get an AI-predicted IELTS band score in seconds with personalized tips for improvement.",
    },
    {
      icon: "👩‍🏫",
      title: "Expert Trainers",
      desc: "Learn from certified professionals.",
      details:
        "Get 1-on-1 mentorship from certified IELTS trainers with years of experience helping students achieve Band 7+.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-14 text-blue-600">
          Why Choose IELTS Pro?
        </h2>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <div
              key={i}
              onClick={() => onOpenFeature(f)}
              className="cursor-pointer bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl hover:scale-105 transition transform border-t-4 border-blue-500"
            >
              <div className="text-5xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-xl mb-2">{f.title}</h3>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ------------------ Testimonials ------------------
function Testimonials() {
  const testimonials = [
    {
      name: "Aman Sharma",
      role: "Student, Band 8",
      review:
        "IELTS Pro helped me score 8! The mock tests felt exactly like the real exam.",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Sara Khan",
      role: "Working Professional",
      review:
        "The trainers were amazing, and the AI scoring gave me instant feedback to improve fast.",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "John Mathew",
      role: "Graduate",
      review:
        "Speaking practice sessions boosted my confidence. I finally cracked my target score!",
      img: "https://randomuser.me/api/portraits/men/75.jpg",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-20 bg-gradient-to-r from-indigo-50 to-blue-100"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-14 text-blue-600">
          What Our Students Say
        </h2>
        <div className="grid gap-10 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition transform text-center"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-blue-500 shadow"
              />
              <p className="text-gray-700 italic mb-6">“{t.review}”</p>
              <h4 className="font-semibold text-blue-600">{t.name}</h4>
              <p className="text-sm text-gray-500">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ------------------ Footer ------------------
function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-700 to-indigo-800 text-white py-12">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-2xl font-bold mb-4">IELTS Pro Institute</h3>
          <p className="text-sm text-gray-200">
            Helping students achieve their dream band scores with expert trainers, AI-powered evaluations, and world-class resources.
          </p>
        </div>
        <div>
          <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="#home" className="hover:underline">Home</a></li>
            <li><a href="#features" className="hover:underline">Features</a></li>
            <li><a href="#testimonials" className="hover:underline">Testimonials</a></li>
            <li><a href="#contactForm" className="hover:underline">Contact</a></li>
          </ul>
        </div>
        <div id="contactForm">
          <h4 className="text-xl font-semibold mb-4">Quick Contact</h4>
          <form className="space-y-3">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <textarea
              rows="3"
              placeholder="Your Message"
              className="w-full px-4 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-yellow-400 text-blue-900 font-semibold py-2 rounded-lg hover:bg-yellow-300 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
      <div className="text-center mt-10 text-sm text-gray-300 border-t border-gray-500 pt-4">
        © {new Date().getFullYear()} IELTS Pro Institute. All Rights Reserved.
      </div>
    </footer>
  );
}

// ------------------ Main App ------------------
export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <div className="font-sans">
      <Navbar />
      <Hero onOpenModal={() => setIsModalOpen(true)} />
      <RegisterModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Features onOpenFeature={(f) => setSelectedFeature(f)} />
      <FeatureModal feature={selectedFeature} onClose={() => setSelectedFeature(null)} />
      <Testimonials />
      <Footer />
    </div>
  );
}
