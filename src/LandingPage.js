import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Navigate to main app with search term
      navigate('/app', { state: { searchQuery: searchTerm } });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-4xl mx-auto text-center px-6">
        {/* Logo/Title Section */}
        <div className="mb-12">
          <h1 className="text-6xl font-bold text-gray-800 mb-4">
            Discount Aggregator
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Compare prices across Amazon, Flipkart, Myntra, and AJIO
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="What are you looking for today?"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors text-lg"
            >
              Search & Compare
            </button>
          </form>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">Smart Search</h3>
            <p className="text-gray-600">Find products across multiple platforms instantly</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-semibold mb-2">Price Comparison</h3>
            <p className="text-gray-600">Compare prices and find the best deals</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">Real-time Data</h3>
            <p className="text-gray-600">Get live prices and current availability</p>
          </div>
        </div>

        {/* Supported Platforms */}
        <div className="mt-12">
          <p className="text-gray-600 mb-4">Supported Platforms:</p>
          <div className="flex justify-center items-center gap-6">
            <div className="text-2xl font-bold text-orange-500">Amazon</div>
            <div className="text-2xl font-bold text-blue-500">Flipkart</div>
            <div className="text-2xl font-bold text-pink-500">Myntra</div>
            <div className="text-2xl font-bold text-green-500">AJIO</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
