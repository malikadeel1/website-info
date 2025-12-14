import React from 'react';
import { NavLink } from 'react-router-dom';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-speed-gradient flex flex-col items-center relative text-white selection:bg-ook-cyan selection:text-black font-sans">

            {/* Header */}
            <header className="w-full flex justify-between items-center p-6 px-10 max-w-7xl mx-auto z-50">
                <div className="text-2xl font-black tracking-tighter italic flex items-center">
                    <span className="mr-4">WEB</span>
                    <span className="text-ook-cyan">TOOLS</span>
                    <span className="text-xs font-normal not-italic text-gray-500 ml-2 border border-gray-700 rounded px-1">PRO</span>
                </div>
                <nav className="flex space-x-8 text-sm font-medium">
                    <NavLink
                        to="/"
                        className={({ isActive }) => `transition-colors hover:text-white ${isActive ? 'text-ook-cyan' : 'text-gray-400'}`}
                    >
                        SPEED TEST
                    </NavLink>
                    <NavLink
                        to="/inspector"
                        className={({ isActive }) => `transition-colors hover:text-white ${isActive ? 'text-ook-cyan' : 'text-gray-400'}`}
                    >
                        SITE INSPECTOR
                    </NavLink>
                    <NavLink
                        to="/technology"
                        className={({ isActive }) => `transition-colors hover:text-white ${isActive ? 'text-ook-cyan' : 'text-gray-400'}`}
                    >
                        TECHNOLOGY
                    </NavLink>
                </nav>
            </header>

            {/* Main Content */}
            <main className="flex-grow w-full max-w-7xl mx-auto flex flex-col">
                {children}
            </main>

            {/* Footer */}
            <footer className="w-full p-6 text-center text-gray-600 text-xs mt-auto">
                <p>© 2024 Web Tools Pro Suite.</p>
            </footer>
        </div>
    );
};

export default Layout;
