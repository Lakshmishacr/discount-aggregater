import React, { useState, useEffect } from 'react';
import ProductCard from '../ProductCard';

const WishlistPage = ({ goBack, canGoBack, goHome }) => {
  const [wishList, setWishList] = useState([]);

  useEffect(() => {
    // Load wishlist from localStorage
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishList(savedWishlist);
  }, []);

  const handleWishlist = (product) => {
    // Get the current wishlist from localStorage or initialize as an empty array
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    // Check if the product is already in the wishlist
    let check = wishlist.find((o) => o.itemLink === product.itemLink);

    if (check !== undefined) {
      // If the product is found, remove it from the wishlist
      wishlist = wishlist.filter((item) => item.itemLink !== product.itemLink);
    } else {
      // If the product is not in the wishlist, add it to the wishlist
      wishlist.push(product);
    }

    // Update the localStorage with the new wishlist array
    localStorage.setItem('wishlist', JSON.stringify(wishlist));

    // Update the state with the new wishlist
    setWishList(wishlist);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Navigation Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">My Wishlist</h1>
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
                Home
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {wishList.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">💔</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Your wishlist is empty</h2>
            <p className="text-lg text-gray-600 mb-8">Start adding products to your wishlist to see them here!</p>
            <button
              onClick={goBack}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {wishList.filter(product => product.imageUrl != null).length} items in your wishlist
              </h2>
              <p className="text-gray-600">Products you've saved for later</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {wishList.filter(product => product.imageUrl != null).map((product, index) => (
                <ProductCard
                  key={index}
                  index={index}
                  liked={true}
                  product={product}
                  handleWishlist={handleWishlist}
                  setshowWebView={() => {}}
                  setwebViewUrl={() => {}}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;
