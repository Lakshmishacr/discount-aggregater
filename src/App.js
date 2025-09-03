import React, { useState } from "react";
import ProductList from "./components/ProductList";
import LandingPage from "./components/LandingPage";
import AboutPage from "./components/AboutPage";
import WishlistPage from "./components/WishlistPage";

const App = () => {
  const [currTab, setCurrTab] = useState("landing"); // default is landing
  const [navigationHistory, setNavigationHistory] = useState(["landing"]);

  const navigateTo = (newTab) => {
    setNavigationHistory(prev => [...prev, newTab]);
    setCurrTab(newTab);
  };

  const goBack = () => {
    if (navigationHistory.length > 1) {
      const newHistory = [...navigationHistory];
      newHistory.pop(); // Remove current page
      const previousPage = newHistory[newHistory.length - 1];
      setNavigationHistory(newHistory);
      setCurrTab(previousPage);
    } else {
      // If no history, go to landing page
      setCurrTab("landing");
    }
  };

  return (
    <div>
      {currTab === "landing" && (
        <LandingPage 
          onEnter={() => navigateTo("products")} 
          onAbout={() => navigateTo("about")} 
        />
      )}
      {currTab === "products" && (
        <ProductList 
          goHome={() => navigateTo("landing")} 
          goBack={goBack}
          canGoBack={navigationHistory.length > 1}
          navigateTo={navigateTo}
        />
      )}
      {currTab === "about" && (
        <AboutPage 
          goHome={() => navigateTo("landing")} 
          goBack={goBack}
          canGoBack={navigationHistory.length > 1}
        />
      )}
      {currTab === "wishlist" && (
        <WishlistPage 
          goHome={() => navigateTo("landing")} 
          goBack={goBack}
          canGoBack={navigationHistory.length > 1}
        />
      )}
    </div>
  );
};

export default App;