import React, { useState } from "react";
import { motion } from "framer-motion";

const LandingPage = ({ onEnter, onAbout }) => {
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [loginData, setLoginData] = useState({ username: '', password: '' });
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        // Simple validation - you can enhance this later
        if (loginData.username && loginData.password) {
            setIsLoggedIn(true);
            setIsLoginOpen(false);
            // You can add actual authentication logic here
            console.log('Login successful:', loginData.username);
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setLoginData({ username: '', password: '' });
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20"
                    animate={{
                        rotate: 360,
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
                <motion.div
                    className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-pink-400 to-orange-500 rounded-full opacity-20"
                    animate={{
                        rotate: -360,
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-10"
                    animate={{
                        y: [-20, 20, -20],
                        x: [-10, 10, -10],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            {/* Login Button - Top Right */}
            <div className="absolute top-6 right-6 z-20">
                {!isLoggedIn ? (
                    <motion.button
                        onClick={() => setIsLoginOpen(true)}
                        className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white rounded-xl font-bold shadow-xl border-2 border-transparent overflow-hidden"
                        whileHover={{ 
                            scale: 1.08,
                            boxShadow: "0 20px 40px rgba(16, 185, 129, 0.4)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        animate={{
                            background: [
                                "linear-gradient(45deg, #10b981, #14b8a6, #06b6d4)",
                                "linear-gradient(45deg, #06b6d4, #10b981, #14b8a6)",
                                "linear-gradient(45deg, #14b8a6, #06b6d4, #10b981)"
                            ]
                        }}
                        transition={{
                            background: {
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }
                        }}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />
                        <span className="relative z-10 flex items-center gap-2">
                            <motion.span
                                animate={{ rotate: [0, 15, -15, 0] }}
                                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                            >
                                🔐
                            </motion.span>
                            Login
                        </span>
                    </motion.button>
                ) : (
                    <motion.div
                        className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-xl shadow-lg border border-gray-200 flex items-center gap-3"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="text-gray-800 font-semibold">Welcome, {loginData.username}!</span>
                        <motion.button
                            onClick={handleLogout}
                            className="text-red-600 hover:text-red-700 font-semibold"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Logout
                        </motion.button>
                    </motion.div>
                )}
            </div>

            {/* Login Form Modal - Center */}
            {isLoginOpen && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsLoginOpen(false)}
                >
                    <motion.div
                        className="bg-white/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-gray-200 w-full max-w-md mx-4 relative"
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 50 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <motion.button
                            onClick={() => setIsLoginOpen(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
                            whileHover={{ scale: 1.1, rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            ×
                        </motion.button>

                        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Welcome Back!</h3>
                        <form onSubmit={handleLogin} className="space-y-6">
                            <div>
                                <input
                                    type="text"
                                    placeholder="Username"
                                    value={loginData.username}
                                    onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300 text-lg"
                                    required
                                />
                            </div>
                            <div>
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={loginData.password}
                                    onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-300 text-lg"
                                    required
                                />
                            </div>
                            <div className="flex gap-4">
                                <motion.button
                                    type="submit"
                                    className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-xl font-bold text-lg hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 shadow-lg"
                                    whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(16, 185, 129, 0.3)" }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Login
                                </motion.button>
                                <motion.button
                                    type="button"
                                    onClick={() => setIsLoginOpen(false)}
                                    className="px-6 py-4 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Cancel
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}

            {/* Main Content */}
            <div className="relative z-10 h-screen flex flex-col justify-center items-center px-6">
                {/* Hero Section */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <motion.h1
                        className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                        whileHover={{ scale: 1.05 }}
                    >
                        Discount Aggregator
                    </motion.h1>
                    
                    <motion.p
                        className="text-2xl md:text-3xl text-gray-700 mb-4 font-medium"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                    >
                        Compare discounts across Amazon, Flipkart, Myntra, and AJIO
                    </motion.p>
                    
                    <motion.p
                        className="text-xl text-gray-600 font-light"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                    >
                        Find the best deals in one place! 🛍️
                    </motion.p>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    className="flex flex-col sm:flex-row gap-6 mb-16"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                >
                    <motion.button
                        onClick={isLoggedIn ? onEnter : () => setIsLoginOpen(true)}
                        className={`group relative px-10 py-4 rounded-2xl text-xl font-semibold shadow-2xl overflow-hidden ${
                            isLoggedIn 
                                ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white" 
                                : "bg-gray-400 text-gray-200 cursor-not-allowed"
                        }`}
                        whileHover={isLoggedIn ? { 
                            scale: 1.05,
                            boxShadow: "0 20px 40px rgba(59, 130, 246, 0.4)"
                        } : {}}
                        whileTap={isLoggedIn ? { scale: 0.95 } : {}}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 1 }}
                    >
                        {isLoggedIn && (
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            />
                        )}
                        <span className="relative z-10 flex items-center gap-3">
                            <motion.span
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                            >
                                {isLoggedIn ? "🛒" : "🔒"}
                            </motion.span>
                            {isLoggedIn ? "Start Shopping" : "Login to Shop"}
                        </span>
                    </motion.button>

                    <motion.button
                        onClick={onAbout}
                        className="group relative px-10 py-4 bg-white/80 backdrop-blur-sm text-gray-800 rounded-2xl text-xl font-semibold shadow-xl border-2 border-gray-200 overflow-hidden"
                        whileHover={{ 
                            scale: 1.05,
                            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
                            borderColor: "rgb(99, 102, 241)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                    >
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                        />
                        <span className="relative z-10 flex items-center gap-3">
                            <motion.span
                                animate={{ rotate: [0, 5, -5, 0] }}
                                transition={{ duration: 3, repeat: Infinity, delay: 2 }}
                            >
                                ℹ️
                            </motion.span>
                            About Us
                        </span>
                    </motion.button>
                </motion.div>

                {/* Enhanced 3D Platform Cards */}
                <motion.div
                    className="flex flex-wrap justify-center items-center gap-8 mb-8"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.4 }}
                >
                    {[
                        { name: 'Amazon', color: 'from-orange-400 to-orange-600', icon: '🛒', bgColor: 'bg-orange-50', borderColor: 'border-orange-200' },
                        { name: 'Flipkart', color: 'from-blue-400 to-blue-600', icon: '🛍️', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
                        { name: 'Myntra', color: 'from-pink-400 to-pink-600', icon: '👗', bgColor: 'bg-pink-50', borderColor: 'border-pink-200' },
                        { name: 'AJIO', color: 'from-green-400 to-green-600', icon: '✨', bgColor: 'bg-green-50', borderColor: 'border-green-200' }
                    ].map((platform, index) => (
                        <motion.div
                            key={platform.name}
                            className="group relative"
                            initial={{ opacity: 0, y: 50, rotateX: -15 }}
                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{ 
                                duration: 0.8, 
                                delay: 1.6 + index * 0.15,
                                type: "spring",
                                stiffness: 100
                            }}
                            whileHover={{ 
                                scale: 1.15,
                                rotateY: 10,
                                rotateX: 5,
                                z: 50
                            }}
                            style={{ perspective: 1000 }}
                        >
                            {/* 3D Card Container */}
                            <motion.div
                                className={`relative w-48 h-32 ${platform.bgColor} rounded-2xl border-2 ${platform.borderColor} shadow-2xl overflow-hidden cursor-pointer`}
                                whileHover={{
                                    boxShadow: "0 25px 50px rgba(0, 0, 0, 0.25), 0 0 30px rgba(59, 130, 246, 0.3)"
                                }}
                                animate={{
                                    y: [0, -5, 0],
                                    rotateY: [0, 2, 0, -2, 0]
                                }}
                                transition={{
                                    y: { duration: 3 + index * 0.5, repeat: Infinity, ease: "easeInOut" },
                                    rotateY: { duration: 4 + index * 0.3, repeat: Infinity, ease: "easeInOut" }
                                }}
                            >
                                {/* Gradient Overlay */}
                                <motion.div
                                    className={`absolute inset-0 bg-gradient-to-br ${platform.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                                />
                                
                                {/* Animated Background Pattern */}
                                <motion.div
                                    className="absolute inset-0 opacity-5"
                                    animate={{
                                        backgroundPosition: ["0% 0%", "100% 100%"],
                                    }}
                                    transition={{
                                        duration: 8,
                                        repeat: Infinity,
                                        repeatType: "reverse"
                                    }}
                                    style={{
                                        backgroundImage: "radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%)"
                                    }}
                                />

                                {/* Content */}
                                <div className="relative z-10 h-full flex flex-col items-center justify-center p-4">
                                    {/* Platform Icon */}
                                    <motion.div
                                        className="text-4xl mb-2"
                                        animate={{
                                            rotate: [0, 10, -10, 0],
                                            scale: [1, 1.1, 1]
                                        }}
                                        transition={{
                                            duration: 2 + index * 0.2,
                                            repeat: Infinity,
                                            delay: index * 0.3
                                        }}
                                    >
                                        {platform.icon}
                                    </motion.div>

                                    {/* Platform Name */}
                                    <motion.h3
                                        className={`text-xl font-bold bg-gradient-to-r ${platform.color} bg-clip-text text-transparent`}
                                        whileHover={{ scale: 1.1 }}
                                    >
                                        {platform.name}
                                    </motion.h3>

                                    {/* Subtitle */}
                                    <motion.p
                                        className="text-xs text-gray-600 font-medium mt-1"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 2 + index * 0.1 }}
                                    >
                                        {platform.name === 'Amazon' && 'Everything Store'}
                                        {platform.name === 'Flipkart' && 'Online Shopping'}
                                        {platform.name === 'Myntra' && 'Fashion Hub'}
                                        {platform.name === 'AJIO' && 'Style & Trends'}
                                    </motion.p>
                                </div>

                                {/* Shine Effect */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30"
                                    animate={{
                                        x: ["-100%", "100%"]
                                    }}
                                    transition={{
                                        duration: 1.5,
                                        repeat: Infinity,
                                        repeatDelay: 3
                                    }}
                                />

                                {/* Glow Effect */}
                                <motion.div
                                    className={`absolute -inset-1 bg-gradient-to-r ${platform.color} rounded-2xl opacity-0 group-hover:opacity-50 blur-sm -z-10`}
                                    animate={{
                                        scale: [1, 1.05, 1],
                                        opacity: [0, 0.3, 0]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: index * 0.5
                                    }}
                                />
                            </motion.div>

                            {/* Floating Particles */}
                            <motion.div
                                className="absolute -top-2 -right-2 w-3 h-3 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100"
                                animate={{
                                    y: [0, -10, 0],
                                    scale: [1, 1.2, 1]
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    delay: index * 0.2
                                }}
                            />
                            <motion.div
                                className="absolute -bottom-2 -left-2 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100"
                                animate={{
                                    y: [0, 10, 0],
                                    scale: [1, 1.3, 1]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: index * 0.3
                                }}
                            />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Enhanced Platform Description */}
                <motion.div
                    className="text-center max-w-4xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 2.2 }}
                >
                    <motion.p
                        className="text-lg text-gray-600 font-medium"
                        animate={{
                            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        style={{
                            background: "linear-gradient(90deg, #6b7280, #3b82f6, #8b5cf6, #6b7280)",
                            backgroundSize: "200% 100%",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text"
                        }}
                    >
                        🚀 Compare discounts across all major platforms instantly
                    </motion.p>
                </motion.div>

                {/* Floating Features */}
                <motion.div
                    className="absolute top-20 left-10 hidden lg:block"
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 2 }}
                >
                    <motion.div
                        className="bg-white/80 backdrop-blur-sm rounded-full p-4 shadow-xl border border-gray-200 w-32 h-32 flex flex-col items-center justify-center"
                        whileHover={{ scale: 1.05, rotateY: 5 }}
                        animate={{ y: [-10, 10, -10] }}
                        transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
                    >
                        <div className="text-2xl mb-1">🔍</div>
                        <h3 className="font-bold text-gray-800 text-xs">Smart Search</h3>
                        <p className="text-xs text-gray-600 text-center">Find products</p>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="absolute top-32 right-10 hidden lg:block"
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 2.2 }}
                >
                    <motion.div
                        className="bg-white/80 backdrop-blur-sm rounded-full p-4 shadow-xl border border-gray-200 w-32 h-32 flex flex-col items-center justify-center"
                        whileHover={{ scale: 1.05, rotateY: -5 }}
                        animate={{ y: [10, -10, 10] }}
                        transition={{ y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
                    >
                        <div className="text-2xl mb-1">💰</div>
                        <h3 className="font-bold text-gray-800 text-xs">Best Discounts</h3>
                        <p className="text-xs text-gray-600 text-center">Save money</p>
                    </motion.div>
                </motion.div>


            </div>
        </div>
    );
};

export default LandingPage;