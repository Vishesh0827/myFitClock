import React from "react";
import { FaHeartbeat, FaAppleAlt, FaBullseye, FaUsers, FaMobileAlt } from "react-icons/fa";

function About() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-slate-800 to-black text-white font-sans">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">
        <h1 className="text-5xl font-extrabold mb-4 text-teal-400">Welcome to myfitClock</h1>
        <p className="text-xl max-w-3xl text-gray-300">
          Your #1 Personal Health Buddy. Transform your fitness journey with a holistic, AI-powered wellness experience.
        </p>
      </section>

      {/* Mission Section */}
      <section className="bg-white/10 backdrop-blur-md rounded-2xl max-w-5xl mx-auto p-8 mb-12 shadow-lg">
        <h2 className="text-3xl font-bold text-teal-300 mb-4">Our Mission</h2>
        <p className="text-lg leading-relaxed text-gray-100">
          We’re on a mission to ignite your life. We believe everyone can achieve peak wellness through personalized guidance,
          smart tracking, and constant motivation — and we're here to guide you every step of the way.
        </p>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <FaHeartbeat />, title: "Holistic Fitness", desc: "Personalized workouts that adapt to your routine." },
          { icon: <FaAppleAlt />, title: "Smart Nutrition", desc: "Track meals, get suggestions, and eat right." },
          { icon: <FaBullseye />, title: "Goal Tracking", desc: "Set your fitness goals and smash them with us." },
          { icon: <FaUsers />, title: "Community", desc: "Be inspired by real people on real journeys." },
          { icon: <FaMobileAlt />, title: "Mobile Friendly", desc: "Access your data anytime, anywhere." }
        ].map((f, index) => (
          <div key={index} className="bg-white/10 rounded-xl p-6 shadow-md hover:scale-105 transition transform duration-300">
            <div className="text-4xl text-teal-300 mb-4">{f.icon}</div>
            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
            <p className="text-gray-200">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="bg-white/5 py-10 text-center mt-12">
        <h2 className="text-3xl font-bold text-teal-300 mb-6">Our Impact</h2>
        <div className="flex flex-wrap justify-center gap-10 text-2xl font-semibold text-gray-100">
          <div><span className="text-teal-400">10K+</span> Users</div>
          <div><span className="text-teal-400">500K+</span> Workouts Logged</div>
          <div><span className="text-teal-400">4.9★</span> App Rating</div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-20 px-6">
        <h2 className="text-4xl font-bold text-white mb-4">Ready to Ignite Your Fitness Journey?</h2>
        <p className="text-lg text-gray-300 mb-6">
          Join thousands of users achieving their health goals with myfitClock.
        </p>
        <button className="bg-teal-500 hover:bg-teal-400 text-white text-lg font-semibold px-6 py-3 rounded-full transition duration-300">
          Get Started
        </button>
      </section>
    </div>
  );
}

export default About;
