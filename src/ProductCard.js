import React from 'react';

const ProductCard = ({ index, product, liked, handleWishlist, setshowWebView, setwebViewUrl }) => {

  // Determine platform logo based on product site or URL
  const getProductSource = () => {
    // First check if product has a site property
    if (product.site) {
      switch (product.site.toLowerCase()) {
        case 'amzn':
        case 'amazon':
          return 'amazon.jpg';
        case 'flpkt':
        case 'flipkart':
          return 'flipkart.png';
        case 'mtra':
        case 'myntra':
          return 'myntra.png';
        case 'ajio':
          return 'ajio.webp';
        default:
          return 'amazon.jpg';
      }
    }
    
    // Fallback to URL detection
    if (product.itemLink) {
      if (product.itemLink.includes('myntra')) return 'myntra.png';
      if (product.itemLink.includes('amazon')) return 'amazon.jpg';
      if (product.itemLink.includes('flipkart')) return 'flipkart.png';
      if (product.itemLink.includes('ajio')) return 'ajio.webp';
    }
    
    // Default to Amazon for sponsored products or unknown sources
    return 'amazon.jpg';
  };

  const productSource = getProductSource();

  const discount =
    parseFloat(product.price) > 0 && parseFloat(product.discountedPrice) > 0
      ? Math.round(((product.price - product.discountedPrice) / product.price) * 100)
      : null;

  return (
    <div className="border rounded-lg shadow-lg overflow-hidden relative group w-full max-w-sm flex flex-col">
      {/* Image Section */}
      <div className="relative h-64 w-full overflow-hidden">
        <img
          className="w-full h-full object-contain"
          src={product.imageUrl}
          alt={product.productTitle || 'Product'}
        />
        <div className="absolute top-0 left-0 w-full h-full bg-white opacity-0 group-hover:opacity-80 transition" />
        <div className="absolute top-2 left-2 text-gray-900 font-semibold p-2 rounded-full text-shadow-md opacity-0 group-hover:opacity-100 transition">
          {index + 1}
        </div>
        <button
          onClick={() => handleWishlist(product)}
          className="absolute top-2 right-2 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg border border-gray-200 opacity-100 hover:bg-white transition-all duration-200"
        >
          {(!liked) ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
              viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
              viewBox="0 0 24 24" fill="#dc2626" stroke="#dc2626" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          )}
        </button>
        <button
          onClick={() => { setwebViewUrl(product.itemLink); setshowWebView(true) }}
          className="absolute bottom-2 right-2 left-2 p-2 font-semibold text-sm bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition"
        >
          VIEW PAGE
        </button>
      </div>

      {/* Details Section */}
      <div className="p-4 flex flex-col justify-between flex-grow">
        {product.brand && product.productTitle && (
          <h2 className="text-xs text-gray-500 font-semibold mb-1 [overflow-wrap:anywhere]">
            {product.brand}
          </h2>
        )}

        <a
          href={product.itemLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-grow"
        >
          {product.productTitle ? (
            <h2 className="text-base font-semibold mb-2 [overflow-wrap:anywhere] line-clamp-2">
              {product.productTitle}
            </h2>
          ) : (
            <div className="mb-2">
              <span className='text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full'>Sponsored</span>
              <p className="text-sm text-gray-600 mt-1">
                {product.brand ? `${product.brand} Product` : 'Product Available'}
              </p>
              {product.site && (
                <p className="text-xs text-gray-500 mt-1">
                  Available on {product.site === 'AMZN' ? 'Amazon' : product.site}
                </p>
              )}
            </div>
          )}
        </a>

        {discount && (
          <div className="w-full bg-emerald-500 text-white text-center text-sm font-bold py-1 mb-2 rounded">
            {discount}% OFF
          </div>
        )}

        <p className="text-sm text-gray-600 font-semibold mb-2">
          {parseFloat(product.discountedPrice) !== 0 && (
            <span className='mr-3'>Rs. {product.discountedPrice}</span>
          )}
          {parseFloat(product.price) !== 0 && (
            <span className='font-light'><s>Rs. {product.price}</s></span>
          )}
        </p>

        {parseFloat(product.rating) !== 0 && (
          <p className="text-xs font-bold mb-2 [overflow-wrap:anywhere]">
            {product.rating} <span className='text-yellow-400'>⭐</span> {parseFloat(product.ratingCount) !== 0 ? `(${product.ratingCount})` : ''}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center">
            <div className="relative">
              <img
                src={`${process.env.PUBLIC_URL}/images/logos/${productSource}`}
                className="h-12 w-12 object-contain border-2 border-gray-300 rounded-lg p-2 bg-white shadow-md"
                alt="source"
                onError={(e) => {
                  e.target.src = `${process.env.PUBLIC_URL}/images/logos/amazon.jpg`;
                }}
              />
            </div>
            <span className="ml-3 text-sm font-bold text-gray-700 capitalize">
              {productSource.replace('.jpg', '').replace('.png', '').replace('.webp', '')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;