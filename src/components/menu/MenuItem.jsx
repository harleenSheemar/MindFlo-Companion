import { FaGlobe, FaStar, FaCalendarCheck } from "react-icons/fa";
import { Link } from "react-router-dom";

const categoryColors = {
  anxiety: "bg-purple-50 text-purple-700",
  depression: "bg-blue-50 text-blue-700",
  lifestyle: "bg-green-50 text-green-700",
  mindfulness: "bg-yellow-50 text-yellow-700",
};

const MenuItem = ({ item }) => {
  const badgeColor = categoryColors[item.category] || "bg-gray-100 text-gray-600";

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col">

      {/* Top color accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-400 to-teal-500" />

      {/* Avatar */}
      <div className="flex flex-col items-center pt-7 px-5">
        <div className="relative mb-1">
          <img
            src={item.image}
            alt={item.name}
            className="w-20 h-20 rounded-full object-cover ring-4 ring-emerald-50"
          />
          {/* Online dot */}
          <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
        </div>

        {/* Name */}
        <h3 className="text-base font-bold text-gray-900 mt-3 text-center">
          {item.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-0.5 mt-1">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} size={11} className="text-yellow-400" />
          ))}
          <span className="text-gray-400 text-xs ml-1">(4.9)</span>
        </div>

        {/* Category badge */}
        <span className={`mt-2 text-xs font-semibold px-3 py-1 rounded-full capitalize ${badgeColor}`}>
          {item.category}
        </span>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-grow px-5 py-4">
        {/* Experience */}
        <p className="text-xs text-gray-500 text-center mb-2">
          <span className="font-semibold text-gray-700">{item.experience}+</span> years experience
        </p>

        {/* Description */}
        <p className="text-gray-500 text-xs leading-relaxed text-center line-clamp-3 mb-3">
          {item.description}
        </p>

        {/* Meta row */}
        <div className="flex items-center justify-center gap-3 text-xs text-gray-400 mt-auto">
          {item.languages && (
            <span className="flex items-center gap-1">
              <FaGlobe size={10} className="text-emerald-500" />
              {item.languages.slice(0, 2).join(", ")}
            </span>
          )}
          {item.sessionType && (
            <span className="flex items-center gap-1 capitalize">
              <span className="w-1 h-1 rounded-full bg-gray-300" />
              {item.sessionType}
            </span>
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 pb-5">
        <Link
          to={`/appointment/${item._id}`}
          className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors"
        >
          <FaCalendarCheck size={13} />
          Book Appointment
        </Link>
      </div>
    </div>
  );
};

export default MenuItem;