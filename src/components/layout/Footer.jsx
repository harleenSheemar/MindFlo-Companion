import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaBrain } from 'react-icons/fa';

const Footer = () => {
  const year = new Date().getFullYear();

  const links = [
    { label: 'Home',              to: '/' },
    { label: 'Find Experts',      to: '/menu' },
    { label: 'Assessment',        to: '/predict' },
    { label: 'Wellness Insights', to: '/history' },
    { label: 'About Us',          to: '/about' },
  ];

  const resources = [
    { label: 'Anxiety Support',      to: '/anxiety' },
    { label: 'Depression Resources', to: '/depression' },
    { label: 'Lifestyle & Habits',   to: '/lifestyle' },
  ];

  const socials = [
    { href: 'https://facebook.com',  icon: <FaFacebook />,  label: 'Facebook' },
    { href: 'https://twitter.com',   icon: <FaTwitter />,   label: 'Twitter' },
    { href: 'https://instagram.com', icon: <FaInstagram />, label: 'Instagram' },
    { href: 'https://linkedin.com',  icon: <FaLinkedin />,  label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Emerald top accent line */}
      <div className="h-0.5 bg-gradient-to-r from-emerald-600 via-emerald-400 to-teal-500" />

      <div className="max-w-7xl mx-auto px-5 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-700 flex items-center justify-center">
                <FaBrain className="text-white text-xs" />
              </div>
              <span className="text-xl font-extrabold">
                <span className="text-emerald-400">Mind</span>
                <span className="text-white">Flo</span>
              </span>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              AI-driven mental wellness tools, expert therapist access, and personalized insights — all in one place.
            </p>

            <div className="flex gap-2">
              {socials.map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 hover:bg-emerald-700 hover:border-emerald-700 text-gray-400 hover:text-white flex items-center justify-center transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Platform</h3>
            <ul className="space-y-2.5">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-gray-400 hover:text-emerald-400 text-sm transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Resources</h3>
            <ul className="space-y-2.5">
              {resources.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-gray-400 hover:text-emerald-400 text-sm transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 p-4 rounded-xl bg-emerald-900/40 border border-emerald-800/50">
              <p className="text-xs font-semibold text-emerald-400 mb-1">Free Assessment</p>
              <p className="text-xs text-gray-400 mb-3 leading-relaxed">Check your mental wellness in minutes.</p>
              <Link to="/predict" className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors">
                Start now →
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Contact</h3>
            <ul className="space-y-3.5">
              {[
                { icon: <FaMapMarkerAlt />, text: 'MindFlo Wellness Hub\nBangalore, Karnataka, India' },
                { icon: <FaPhone />,        text: '+91 98765 43210' },
                { icon: <FaEnvelope />,     text: 'support@mindflo.in' },
              ].map(({ icon, text }, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-emerald-500 text-xs flex-shrink-0 mt-0.5">
                    {icon}
                  </div>
                  <span className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">&copy; {year} MindFlo. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Privacy</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;