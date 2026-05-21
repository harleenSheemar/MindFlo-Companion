import { FaHeart, FaShieldAlt, FaSmileBeam, FaHandsHelping, FaBrain, FaChartLine } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  const values = [
    {
      icon: <FaShieldAlt className="text-3xl text-indigo-500" />,
      title: 'Privacy & Security',
      description: 'We ensure a strictly confidential, non-judgmental, and safe environment where your data is protected with utmost care.'
    },
    {
      icon: <FaSmileBeam className="text-3xl text-indigo-500" />,
      title: 'Empathetic Approach',
      description: 'Built by people who care. Every aspect of MindFlo is designed with deep empathy, prioritizing your emotional well-being.'
    },
    {
      icon: <FaHandsHelping className="text-3xl text-indigo-500" />,
      title: 'Inclusivity & Access',
      description: 'Mental health support should be available to everyone. We strive to create tools that are universally accessible and inclusive.'
    },
    {
      icon: <FaBrain className="text-3xl text-indigo-500" />,
      title: 'Evidence-Based',
      description: 'Our tools, assessments, and strategies are grounded in trusted clinical frameworks to provide real, actionable support.'
    }
  ];

  const offerings = [
    {
      icon: <FaChartLine className="text-xl text-green-500" />,
      title: "Wellness Predictions",
      body: "AI-driven wellness checks to help identifying stress and anxiety."
    },
    {
      icon: <FaHeart className="text-xl text-rose-500" />,
      title: "Expert Appointments",
      body: "Seamlessly connect with licensed professionals in a secure portal."
    },
    {
      icon: <FaHandsHelping className="text-xl text-blue-500" />,
      title: "Guided Resources",
      body: "Library of coping mechanisms and guides for daily emotional care."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-16">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-20 px-6 border-b border-indigo-100">
        <div className="max-w-4xl mx-auto text-center animate-in fade-in slide-in-from-bottom-6 duration-700">
          <div className="inline-block bg-indigo-100 text-indigo-700 font-semibold px-4 py-1.5 rounded-full mb-6">
            You Are Not Alone
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">
            Nurturing Minds, <br className="hidden md:block"/> Empowering Lives.
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            MindFlo is dedicated to breaking boundaries in mental healthcare. We provide a safe, 
            supportive space equipped with the tools you need to understand, navigate, and enhance your emotional well-being.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <div className="aspect-square bg-gradient-to-tr from-indigo-200 to-indigo-50 rounded-3xl p-6 shadow-sm flex items-center justify-center">
              <FaHeart className="text-[12rem] text-indigo-400 opacity-80" />
            </div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 relative inline-block">
              Our Mission
              <span className="absolute bottom-0 left-0 w-1/3 h-1 bg-indigo-500 rounded-full"></span>
            </h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              In a fast-paced world, mental health often takes a backseat. We built MindFlo to change that narrative. 
              Our mission is to proactively promote mental wellness, offer immediate emotional support, and make 
              professional guidance accessible to anyone, anywhere.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              We envision a future where mental health awareness is universal—where seeking help is as natural as taking a breath. 
              Through technology and compassion, we are building a supportive bridge toward lasting healing.
            </p>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-10">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offerings.map((item, idx) => (
              <div key={idx} className="p-8 bg-slate-50 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition duration-300">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mx-auto mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values / Why Choose Us */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose MindFlo?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We operate on core principles that put your emotional safety and personal growth first.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((value, index) => (
            <div key={index} className="flex gap-6 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:-translate-y-1 transition duration-300">
              <div className="shrink-0 mt-1">{value.icon}</div>
              <div>
                <h3 className="font-bold text-xl text-slate-800 mb-2">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 mb-10">
        <div className="bg-indigo-600 rounded-3xl p-12 text-center shadow-xl shadow-indigo-200 text-white border border-indigo-700">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Your Wellness Journey Starts Today</h2>
          <p className="text-indigo-100 text-lg mb-8 max-w-xl mx-auto">
            Take a deep breath and take the first step. Explore our resources, connect with our professionals, or take a wellness assessment.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/predict" className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-full shadow-lg hover:bg-slate-50 transition transform hover:scale-105">
              Take Assessment
            </Link>
            <Link to="/menu" className="px-8 py-3 bg-indigo-500 border border-indigo-400 text-white font-bold rounded-full shadow-lg hover:bg-indigo-400 transition transform hover:scale-105">
              Find an Expert
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;