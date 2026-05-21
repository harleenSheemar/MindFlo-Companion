
import React from "react";

const MenuFilters = ({ onFilterChange }) => {
  const [localFilters, setLocalFilters] = React.useState({
    category: "",
    sessionType: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedFilters = {
      ...localFilters,
      [name]: value
    };

    setLocalFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  return (
    <div className="menu-filters">

      {/* Category Filter */}
      <select
        name="category"
        value={localFilters.category}
        onChange={handleChange}
      >
        <option value="">All Resources</option>
        <option value="anxiety">Anxiety Support</option>
        <option value="depression">Depression Help</option>
        <option value="lifestyle">Healthy Lifestyle</option>
        <option value="mindfulness">Mindfulness</option>
      </select>

      {/* Session Type Filter */}
      <select
        name="sessionType"
        value={localFilters.sessionType}
        onChange={handleChange}
      >
        <option value="">All Sessions</option>
        <option value="individual">Individual Counselling</option>
        <option value="couple">Couple Counselling</option>
      </select>

    </div>
  );
};

export default MenuFilters;

