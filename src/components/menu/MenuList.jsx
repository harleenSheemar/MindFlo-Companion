import { useState, useEffect } from "react";
import MenuItem from "./MenuItem";
import { menuAPI } from "../../utils/api";
import { FaSpinner } from "react-icons/fa";

const categories = [
  { id: "all", name: "All" },
  { id: "anxiety", name: "Anxiety" },
  { id: "depression", name: "Depression" },
  { id: "lifestyle", name: "Lifestyle" },
  { id: "mindfulness", name: "Mindfulness" },
];

const MenuList = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [sessionFilter, setSessionFilter] = useState(false);

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        setLoading(true);
        const params = {};
        if (activeCategory !== "all") params.category = activeCategory;
        if (sessionFilter) params.sessionType = "individual";

        const response = await menuAPI.getAllItems(params);
        setMenuItems(response.data.data);
        setError(null);
      } catch (err) {
        setError("Failed to load experts. Please try again later.");
        console.error("Error fetching resources:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenuItems();
  }, [activeCategory, sessionFilter]);

  return (
    <div>
      {/* Filters Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                activeCategory === cat.id
                  ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
                  : "bg-white text-gray-600 border-gray-200 hover:border-emerald-500 hover:text-emerald-700"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Session Toggle */}
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <div
            onClick={() => setSessionFilter(!sessionFilter)}
            className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
              sessionFilter ? "bg-emerald-600" : "bg-gray-200"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                sessionFilter ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </div>
          <span className="text-sm text-gray-600">Individual sessions only</span>
        </label>
      </div>

      {/* States */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <FaSpinner className="animate-spin text-emerald-600 text-3xl" />
          <p className="text-sm text-gray-400">Loading experts...</p>
        </div>
      )}

      {error && !loading && (
        <div className="text-center py-16">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {!loading && !error && menuItems.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400 text-sm">No experts found for this filter.</p>
        </div>
      )}

      {/* Grid */}
      {!loading && !error && menuItems.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {menuItems.map((item) => (
            <MenuItem key={item._id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuList;
