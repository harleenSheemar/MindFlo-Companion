import MenuList from '../components/menu/MenuList';

const MenuPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Header */}
      <div className="bg-white border-b border-gray-100 pt-24 pb-10 px-4 text-center">
        <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
          Our Specialists
        </span>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Meet the Experts</h1>
        <p className="text-gray-500 text-base max-w-lg mx-auto leading-relaxed">
          Connect with certified mental health professionals who genuinely care about your wellbeing.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <MenuList />
      </div>
    </div>
  );
};

export default MenuPage;