import React from "react";
import { Link } from "react-router-dom";

const Lifestyle = () => {
  return (
    <div className="bg-[#e8d6bd] min-h-screen">

      {/* HERO */}
      <section
        className="relative h-[420px] flex items-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/images/lifestyle-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative container mx-auto px-6 text-white">

          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
            Healthy Lifestyle
          </h1>

          <p className="text-xl italic text-gray-200 mb-6 max-w-2xl">
            “Small daily habits can create a big impact on your mental wellbeing.”
          </p>

          <div className="flex gap-4">

            <Link to="/menu">
              <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-full font-semibold shadow-md transition duration-300">
                Start Healthy Habits
              </button>
            </Link>

            <button className="bg-teal-700 hover:bg-teal-800 px-6 py-3 rounded-full font-semibold shadow-md transition duration-300">
              Explore Wellness Tips
            </button>

          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="container mx-auto px-6 py-12 space-y-10">

        {/* ABOUT */}
        <div className="bg-gray-100 rounded-2xl shadow-lg p-8 text-gray-700 leading-relaxed text-lg">
          <p>
            Lifestyle habits such as sleep, diet, physical activity, and screen
            time significantly affect mental health. Maintaining healthy
            routines can help reduce stress and improve emotional wellbeing.
          </p>

          <p className="mt-4">
            Developing positive daily habits supports both mental and physical
            health. Balanced routines help individuals stay productive,
            energized, and emotionally stable.
          </p>

          <p className="mt-4">
            Making small lifestyle improvements can lead to long-term benefits
            for overall wellbeing.
          </p>
        </div>

        {/* HEALTHY HABITS */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Healthy Lifestyle Habits
          </h2>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Maintain a consistent sleep schedule</li>
            <li>Exercise regularly</li>
            <li>Eat balanced and nutritious meals</li>
            <li>Practice mindfulness and relaxation</li>
            <li>Limit excessive screen time</li>
          </ul>
        </div>

        {/* COMMON MISTAKES */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Lifestyle Mistakes That Affect Mental Health
          </h2>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Irregular sleep patterns</li>
            <li>Poor diet and lack of nutrients</li>
            <li>Excessive social media use</li>
            <li>Lack of physical activity</li>
            <li>Ignoring stress and burnout</li>
          </ul>
        </div>

      </section>
    </div>
  );
};

export default Lifestyle;