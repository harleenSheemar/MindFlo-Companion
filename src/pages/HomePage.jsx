import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBrain, FaHeartbeat, FaUserFriends } from 'react-icons/fa';

const heroSlides = [
  {
    image: '/assets/images/assessment.jpg',
    tag: 'Self-check in a calm space',
    title: 'Understand how you feel today',
    description:
      'Start with a quick mental wellness assessment and get clearer insight into your stress, mood, and emotional patterns.',
  },
  {
    image: '/assets/images/Wellness.jpg',
    tag: 'Track progress over time',
    title: 'Build healthier daily habits',
    description:
      'Use simple wellness tools to stay consistent, monitor your routines, and make progress that lasts.',
  },
  {
    image: '/assets/images/guidance.jpg',
    tag: 'Support when you need it',
    title: 'Find guidance that feels personal',
    description:
      'Explore supportive resources and expert-backed tools that help you move forward with confidence.',
  },
  {
    image: '/assets/images/depression-bg.jpg',
    tag: 'A gentler way to begin',
    title: 'Take one step at a time',
    description:
      'Whether you are feeling anxious, low, or overwhelmed, MindFlo helps you start with a manageable next step.',
  },
];

const HomePage = () => {
  const [featureFlip, setFeatureFlip] = useState([false, false, false]);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, []);

  const goToPreviousSlide = () => {
    setActiveSlide((currentSlide) =>
      currentSlide === 0 ? heroSlides.length - 1 : currentSlide - 1,
    );
  };

  const goToNextSlide = () => {
    setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length);
  };

  const features = [
    {
      icon: <FaBrain />,
      title: "Mental Health Assessment",
      image: "/assets/images/assessment.jpg",
      description:
        "Use AI-powered tools to evaluate stress, anxiety, and emotional wellbeing in detail. Track your mood, complete assessments, and get personalized recommendations tailored to your mental health needs.",
    },
    {
      icon: <FaHeartbeat />,
      title: "Wellness Tracking",
      image: "/assets/images/Wellness.jpg",
      description:
        "Track your habits, monitor your mood, and observe your mental health over time with detailed analytics and actionable insights. Stay on top of your wellness journey effortlessly.",
    },
    {
      icon: <FaUserFriends />,
      title: "Guided Support",
      image: "/assets/images/guidance.jpg",
      description:
        "Access helpful resources, guidance, and tools to improve emotional wellbeing. Connect with communities, get expert tips, and receive guidance to stay motivated and supported.",
    },
  ];

  const wellnessResources = [
    {
      id: 1,
      title: "Anxiety",
      description:
        "Feeling overwhelmed or constantly worried may be a sign of anxiety. Learn practical techniques and resources to calm your mind, manage stress, and regain emotional balance.",
      image: "/assets/images/anxiety.jpg",
      link: "/anxiety",
    },
    {
      id: 2,
      title: "Depression",
      description:
        "Depression can affect how you feel, think, and handle daily activities. Explore supportive resources and tools to help regain emotional strength.",
      image: "/assets/images/depression.jpg",
      link: "/depression",
    },
    {
      id: 3,
      title: "Lifestyle Issues",
      description:
        "Daily habits like sleep, diet, and screen time influence mental wellbeing. Discover tips to build healthier routines.",
      image: "/assets/images/lifestyle.jpg",
      link: "/lifestyle",
    },
  ];



  return (
    <div>

      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.title}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out ${
                index === activeSlide ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ backgroundImage: `url('${slide.image}')` }}
              aria-hidden={index !== activeSlide}
            />
          ))}

          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/70" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.22),transparent_45%)]" />
        </div>

        <div className="relative z-10 flex min-h-screen items-center justify-center px-6 py-24 md:px-12">
          <div className="mx-auto w-full max-w-5xl text-center text-white">
            <span className="mb-5 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-100 shadow-lg backdrop-blur-sm">
              {heroSlides[activeSlide].tag}
            </span>

            <h1 className="hero-text-shadow text-4xl font-extrabold leading-tight sm:text-5xl md:text-7xl" style={{color:"#70d1e0ff"}}>
              Every Emotion Counts 
              <br />
              <span className="text-emerald-300">
                Nurture Your Mind, Nourish Your Life
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/90 sm:text-xl md:text-2xl">
              Discover tools to understand your emotions, improve mental
              wellness, and build a healthier, happier mindset.
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-emerald-50/80 sm:text-base md:text-lg">
              {heroSlides[activeSlide].description}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/predict"
                className="rounded-xl bg-emerald-600 px-8 py-3 font-bold text-white shadow-[0_12px_30px_rgba(16,185,129,0.35)] transition-transform duration-300 hover:-translate-y-1 hover:bg-emerald-500"
              >
                Start Assessment
              </Link>

              <Link
                to="/about"
                className="rounded-xl border border-white/80 bg-white/10 px-8 py-3 font-bold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white hover:text-slate-900"
              >
                Learn More
              </Link>
            </div>

            <div className="mt-12 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={goToPreviousSlide}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white hover:text-slate-900"
                aria-label="Previous slide"
              >
                <FaArrowRight className="rotate-180" />
              </button>

              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-sm">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    className={`slider-dot ${index === activeSlide ? 'active' : ''}`}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-pressed={index === activeSlide}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goToNextSlide}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white hover:text-slate-900"
                aria-label="Next slide"
              >
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">

          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Why Choose MindFlo
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="perspective w-full h-80">

                <div className={`flip-card-inner ${featureFlip[index] ? "rotate-y-180" : ""}`}>

                  {/* Front */}
                  <div className="flip-card-front relative rounded-2xl shadow-lg overflow-hidden">

                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black bg-opacity-20 flex flex-col justify-center items-center p-4 text-center">
                      <div className="text-4xl mb-3 text-white">
                        {feature.icon}
                      </div>

                      <h3 className="text-xl font-semibold text-white mb-2">
                        {feature.title}
                      </h3>

                      <p className="text-white/90 text-sm">
                        {feature.description.slice(0, 80)}...
                      </p>

                      <button
                        className="mt-4 px-6 py-2 bg-emerald-700 text-white rounded-full hover:bg-emerald-800 transition font-semibold text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          const newFlip = [...featureFlip];
                          newFlip[index] = true;
                          setFeatureFlip(newFlip);
                        }}
                      >
                        Learn More
                      </button>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="flip-card-back rounded-2xl shadow-lg bg-white p-6 flex flex-col justify-center items-center">

                    <h3 className="text-xl font-bold text-emerald-700 mb-3">
                      {feature.title}
                    </h3>

                    <p className="text-gray-700 text-center mb-4">
                      {feature.description}
                    </p>

                    <button
                      className="px-6 py-2 bg-emerald-700 text-white rounded-full hover:bg-emerald-800 transition font-semibold text-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        const newFlip = [...featureFlip];
                        newFlip[index] = false;
                        setFeatureFlip(newFlip);
                      }}
                    >
                      Flip Back
                    </button>

                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Featured MindFlo Resources */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">

          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Empowering Your Mental Health Journey
          </h2>

          <Link
            to="/resources"
            className="inline-flex items-center space-x-2 text-emerald-700 hover:text-emerald-800 font-semibold mb-12 transition-colors"
          >
            <span>Explore All Resources</span>
            <FaArrowRight />
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {wellnessResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition duration-300"
              >
                <div className="flex justify-center mb-6">
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="w-44 h-28 object-cover rounded-xl shadow-md"
                  />
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {resource.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {resource.description}
                </p>

                <Link
                  to={resource.link}
                  className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold hover:text-emerald-800 transition-colors text-sm"
                >
                  Read More <FaArrowRight className="text-xs" />
                </Link>



              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-800 text-center">
        <div className="container mx-auto px-4">

          <span className="inline-block bg-white/10 text-emerald-200 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Start Free
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-white">
            Ready to Improve Your Mental Wellness?
          </h2>

          <p className="text-emerald-100/70 text-base mb-8 max-w-xl mx-auto leading-relaxed">
            Start your journey toward better emotional health with our
            AI-powered mental wellness tools and personalized insights.
          </p>

          <Link
            to="/predict"
            className="inline-block bg-white text-emerald-800 py-3 px-9 rounded-xl font-bold text-sm hover:bg-emerald-50 transition duration-200 shadow-lg"
          >
            Take Free Assessment →
          </Link>

        </div>
      </section>

    </div>
  );
};

export default HomePage;

