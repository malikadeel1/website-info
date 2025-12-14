import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaSun, FaMoon } from 'react-icons/fa';
import { ThemeProvider, useTheme } from '../context/ThemeContext';

const Header = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="bg-white dark:bg-black/50 backdrop-blur-md border-b border-gray-200 dark:border-white/10 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-ook-cyan rounded-full flex items-center justify-center font-bold text-black text-xs flex-shrink-0">
                        WT
                    </div>
                    <span className="font-bold text-base md:text-lg tracking-wider text-black dark:text-white truncate">WEB TOOLS</span>
                    <span className="text-[10px] md:text-xs font-normal not-italic text-gray-500 ml-1 md:ml-2 border border-gray-700 rounded px-1 hidden sm:inline-block">PRO</span>
                </div>

                <div className="flex items-center space-x-2 md:space-x-8">
                    <nav className="flex space-x-3 md:space-x-8 text-xs md:text-sm font-medium overflow-x-auto max-w-[220px] sm:max-w-none no-scrollbar mask-linear-fade">
                        <NavLink
                            to="/speed"
                            className={({ isActive }) => `whitespace-nowrap transition-colors hover:text-ook-cyan ${isActive ? 'text-ook-cyan' : 'text-gray-500 dark:text-gray-400'}`}
                        >
                            SPEED TEST
                        </NavLink>
                        <NavLink
                            to="/inspector"
                            className={({ isActive }) => `whitespace-nowrap transition-colors hover:text-ook-cyan ${isActive ? 'text-ook-cyan' : 'text-gray-500 dark:text-gray-400'}`}
                        >
                            INSPECTOR
                        </NavLink>
                        <NavLink
                            to="/technology"
                            className={({ isActive }) => `whitespace-nowrap transition-colors hover:text-ook-cyan ${isActive ? 'text-ook-cyan' : 'text-gray-500 dark:text-gray-400'}`}
                        >
                            TECH
                        </NavLink>
                    </nav>

                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-600 dark:text-yellow-400"
                        title="Toggle Theme"
                    >
                        {theme === 'dark' ? <FaSun /> : <FaMoon className="text-purple-600" />}
                    </button>
                </div>
            </div>
        </header>
    );
};

const Footer = () => (
    <footer className="w-full py-6 text-center text-gray-500 text-xs border-t border-gray-200 dark:border-white/10 mt-auto bg-gray-50 dark:bg-black">
        <div className="flex flex-col space-y-2">
            <p>&copy; 2025 Web Tools Pro Suite. All rights reserved.</p>
        </div>
    </footer>
);

const Layout = ({ children }) => {
    return (
        <ThemeProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-white font-sans selection:bg-ook-cyan selection:text-black flex flex-col transition-colors duration-300">
                <Header />
                <main className="flex-grow flex flex-col items-center justify-center p-4">
                    {children}
                </main>
                <Footer />
            </div>
        </ThemeProvider>
    );
};

export default Layout;
