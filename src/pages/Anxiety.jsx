import React from "react";
import { Link } from "react-router-dom";

const Anxiety = () => {
  return (
    <div className="bg-[#e8d6bd] min-h-screen">

      {/* HERO SECTION */}
      <section
        className="relative h-[420px] flex items-center bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/images/anxiety-bg.jpg')",
        }}
      >

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative container mx-auto px-6 text-white">
          
          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
            Anxiety Counselling
          </h1>

          <p className="text-xl italic text-gray-200 mb-6 max-w-2xl">
            “Anxiety does not empty tomorrow of its sorrows, but only empties today of its strength.”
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

      {/* CONTENT SECTION */}
      <section className="container mx-auto px-6 py-12 space-y-10">

        {/* ABOUT ANXIETY CARD */}
        <div className="bg-gray-100 rounded-2xl shadow-lg p-8 text-gray-700 leading-relaxed text-lg">
          <p>
            Anxiety is a state of apprehension or worries that nearly often
            comes with a sense of impending disaster. Most times it involves
            strong, excessive, and persistent worry over everyday circumstances
            typically experienced by those with anxiety disorders.
          </p>

          <p className="mt-4">
            <span className="text-cyan-600 font-semibold">What-ifs</span> appear
            to plague us continually when we are anxious. “What if something
            goes wrong?” “What if I don't do well?” “What if they disapprove of
            me?”
          </p>

          <p className="mt-4">
            Anxiety concerns sometimes entail recurrent episodes of acute
            anxiety, fear, or terror that spike in a matter of minutes. These
            episodes become uncomfortable, and hard to regulate and are usually
            out of proportion to the real threat, interfering with daily
            activities.
          </p>

          <p className="mt-4">
            When these feelings last for about 6 months, you may be struggling
            with an anxiety disorder. Seeking help from a mental health
            professional during this time is crucial to your mental well-being.
          </p>
        </div>

        {/* SIGNS & SYMPTOMS CARD */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Signs & Symptoms of Anxiety
          </h2>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Excessive worrying or overthinking</li>
            <li>Restlessness or feeling constantly on edge</li>
            <li>Difficulty concentrating</li>
            <li>Rapid heartbeat or sweating</li>
            <li>Trouble sleeping or insomnia</li>
            <li>Feeling overwhelmed by daily tasks</li>
          </ul>
        </div>

        {/* MYTHS CARD */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Common Myths About Anxiety
          </h2>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Myth: Anxiety is just overthinking.</li>
            <li>Myth: People with anxiety are weak.</li>
            <li>Myth: Anxiety will go away on its own.</li>
            <li>Myth: Only adults experience anxiety.</li>
            <li>Myth: Medication is the only treatment.</li>
          </ul>
        </div>

      </section>
    </div>
  );
};

export default Anxiety;