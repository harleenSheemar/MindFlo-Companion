import React from "react";
import { Link } from "react-router-dom";

const Depression = () => {
  return (
    <div className="bg-[#e8d6bd] min-h-screen">

      {/* HERO SECTION */}
      <section
        className="relative h-[420px] flex items-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/images/depression-bg.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative container mx-auto px-6 text-white">

          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
            Depression Support
          </h1>

          <p className="text-xl italic text-gray-200 mb-6 max-w-2xl">
            “You are not alone in this journey. Healing takes time and support.”
          </p>

          <div className="flex gap-4">

            <Link to="/menu">
              <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-full font-semibold shadow-md transition duration-300">
                Find My Therapist
              </button>
            </Link>

            <button className="bg-teal-700 hover:bg-teal-800 px-6 py-3 rounded-full font-semibold shadow-md transition duration-300">
              Book Session
            </button>

          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="container mx-auto px-6 py-12 space-y-10">

        {/* ABOUT */}
        <div className="bg-gray-100 rounded-2xl shadow-lg p-8 text-gray-700 leading-relaxed text-lg">
          <p>
            Depression is a common mental health condition that affects how a
            person feels, thinks, and behaves. It can lead to feelings of
            sadness, loss of interest in activities, and difficulty functioning
            in daily life.
          </p>

          <p className="mt-4">
            It may develop due to a combination of biological, psychological,
            and social factors. Early recognition and proper support can help
            individuals manage depression effectively.
          </p>

          <p className="mt-4">
            Professional therapy, lifestyle changes, and supportive
            relationships play an important role in recovery.
          </p>
        </div>

        {/* SIGNS */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Signs & Symptoms of Depression
          </h2>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Persistent sadness or emptiness</li>
            <li>Loss of interest in activities</li>
            <li>Fatigue or lack of energy</li>
            <li>Difficulty concentrating</li>
            <li>Changes in sleep patterns</li>
            <li>Feelings of hopelessness</li>
          </ul>
        </div>

        {/* MYTHS */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Common Myths About Depression
          </h2>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Myth: Depression is just sadness.</li>
            <li>Myth: Strong people do not get depressed.</li>
            <li>Myth: You can simply "snap out of it".</li>
            <li>Myth: Only adults experience depression.</li>
            <li>Myth: Therapy does not help.</li>
          </ul>
        </div>

      </section>
    </div>
  );
};

export default Depression;