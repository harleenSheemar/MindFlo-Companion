import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  FaUser, FaSignOutAlt,
  FaHistory, FaChevronDown, FaBrain
} from 'react-icons/fa';

const Header = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [avatarLoadError, setAvatarLoadError] = useState(false);
  const dropdownRef = useRef(null);
  const profileImageSrc = String(currentUser?.profilePicture || '').trim();


  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const fn = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  useEffect(() => {
    setAvatarLoadError(false);
  }, [profileImageSrc]);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
    setIsMenuOpen(false);
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? 'text-emerald-700 font-semibold text-sm relative after:absolute after:bottom-[-20px] after:left-0 after:w-full after:h-[2px] after:bg-emerald-600 after:rounded-full'
      : 'text-gray-600 hover:text-emerald-700 text-sm font-medium transition-colors duration-200';

  const navLinks = [
    { to: '/',            label: 'Home', end: true },
    { to: '/menu',        label: 'Experts' },
    { to: '/predict',     label: 'Assessment' },
    { to: '/history',     label: 'Insights' },
    { to: '/about',       label: 'About' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 bg-white transition-shadow duration-300 header-height ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 h-full flex items-center justify-between">

        {/* ── Logo ─────────────────────────────────────────────── */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-emerald-700 flex items-center justify-center shadow-sm">
            <FaBrain className="text-white text-xs" />
          </div>
          <span className="text-xl font-extrabold tracking-tight">
            <span className="text-emerald-800">Mind</span>
            <span className="text-emerald-500">Flo</span>
          </span>
        </Link>

        {/* ── Desktop Nav ──────────────────────────────────────── */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={navLinkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* ── Actions ──────────────────────────────────────────── */}
        <div className="flex items-center gap-3">

          {/* Desktop */}
          <div className="hidden md:block relative" ref={dropdownRef}>
              <div>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 hover:border-emerald-400 text-gray-700 hover:text-emerald-700 transition-all duration-200 text-sm font-medium"
                >
                  <div className="w-6 h-6 rounded-full bg-emerald-700 flex items-center justify-center">
                    <FaUser className="text-white text-[10px]" />
                  </div>
                  <span>{currentUser ? 'Session Active' : 'Loading...'}</span>
                  <FaChevronDown className={`text-[10px] text-gray-400 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isDropdownOpen && currentUser && (
                  <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-100 rounded-2xl shadow-card-lg py-2 z-50">
                    <div className="px-4 py-2.5 border-b border-gray-50">
                      <p className="text-xs text-gray-400">Anonymous Session</p>
                      <p className="text-sm font-semibold text-gray-800 truncate">{currentUser.name}</p>
                    </div>

                    <Link
                      to="/profile"
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <FaUser className="text-emerald-600 text-xs" />
                      Session Details
                    </Link>

                    <Link
                      to="/history"
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <FaHistory className="text-emerald-600 text-xs" />
                      Wellness Insights
                    </Link>

                    <Link
                      to="/appointments/history"
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <FaHistory className="text-emerald-600 text-xs" />
                      Appointment History
                    </Link>

                    <div className="border-t border-gray-50 mt-1 pt-1">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2.5 w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <FaSignOutAlt className="text-xs" />
                        Session Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ──────────────────────────────────────────── */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg px-5 py-4">
          <nav className="flex flex-col gap-0.5 mb-4">
            {navLinks.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-emerald-700'
                  }`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="border-t border-gray-100 pt-3">
              <div className="flex flex-col gap-0.5">
                <div className="px-3 py-2 flex items-center gap-3 mb-1">
                  <div className="w-9 h-9 rounded-full bg-emerald-700 flex items-center justify-center">
                    <FaUser className="text-white text-sm" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Session Active</p>
                    <p className="text-xs text-gray-400">{currentUser?.name}</p>
                  </div>
                </div>

                <Link to="/profile" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  <FaUser className="text-emerald-600 text-xs" />
                  Session Details
                </Link>

                <Link to="/appointments/history" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors" onClick={() => setIsMenuOpen(false)}>
                  <FaHistory className="text-emerald-600 text-xs" />
                  Appointment History
                </Link>

                <button onClick={handleLogout} className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors w-full text-left mt-1">
                  <FaSignOutAlt className="text-xs" />
                  Session Logout
                </button>
              </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;