import React from "react";

const AboutPage = ({ goHome, goBack, canGoBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Navigation Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">Discount Aggregator</h1>
            <div className="flex gap-3">
              {canGoBack && (
                <button
                  onClick={goBack}
                  className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  ← Back
                </button>
              )}
              <button
                onClick={goHome}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-800 mb-6">About Our Platform</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're revolutionizing online shopping by bringing you the best deals from all major e-commerce platforms in one place.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">Our Mission</h3>
          <p className="text-lg text-gray-600 text-center max-w-4xl mx-auto leading-relaxed">
            To empower consumers with transparent, real-time price comparisons across multiple e-commerce platforms, 
            helping them make informed purchasing decisions and save money on every purchase.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">🔍</div>
            <h4 className="text-xl font-semibold mb-3">Comprehensive Search</h4>
            <p className="text-gray-600">
              Search across Amazon, Flipkart, Myntra, and AJIO simultaneously to find the best deals.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">💰</div>
            <h4 className="text-xl font-semibold mb-3">Price Comparison</h4>
            <p className="text-gray-600">
              Compare prices side-by-side to ensure you're getting the best value for your money.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">⚡</div>
            <h4 className="text-xl font-semibold mb-3">Real-time Updates</h4>
            <p className="text-gray-600">
              Get live pricing and availability information updated in real-time.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">🛡️</div>
            <h4 className="text-xl font-semibold mb-3">Secure & Reliable</h4>
            <p className="text-gray-600">
              Your data is safe with us. We use secure connections and don't store personal information.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">📱</div>
            <h4 className="text-xl font-semibold mb-3">Easy to Use</h4>
            <p className="text-gray-600">
              Simple, intuitive interface that makes price comparison effortless for everyone.
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-4xl mb-4">🎯</div>
            <h4 className="text-xl font-semibold mb-3">Accurate Results</h4>
            <p className="text-gray-600">
              Our advanced algorithms ensure you get the most accurate and up-to-date pricing information.
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">Search</h4>
              <p className="text-gray-600">Enter the product you're looking for in our search bar</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">Compare</h4>
              <p className="text-gray-600">We search across all major platforms and show you the results</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">Save</h4>
              <p className="text-gray-600">Choose the best deal and save money on your purchase</p>
            </div>
          </div>
        </div>

        {/* Supported Platforms */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Supported Platforms</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 border-2 border-orange-200 rounded-xl">
              <div className="text-3xl font-bold text-orange-500 mb-2">Amazon</div>
              <p className="text-gray-600">World's largest online marketplace</p>
            </div>
            
            <div className="text-center p-4 border-2 border-blue-200 rounded-xl">
              <div className="text-3xl font-bold text-blue-500 mb-2">Flipkart</div>
              <p className="text-gray-600">India's leading e-commerce platform</p>
            </div>
            
            <div className="text-center p-4 border-2 border-pink-200 rounded-xl">
              <div className="text-3xl font-bold text-pink-500 mb-2">Myntra</div>
              <p className="text-gray-600">Fashion and lifestyle destination</p>
            </div>
            
            <div className="text-center p-4 border-2 border-green-200 rounded-xl">
              <div className="text-3xl font-bold text-green-500 mb-2">AJIO</div>
              <p className="text-gray-600">Reliance's fashion and lifestyle platform</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
