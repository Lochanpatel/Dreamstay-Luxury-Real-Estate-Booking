
import React from 'react';

interface HeaderProps {
  onViewChange: (view: string) => void;
  currentView: string;
}

const Header: React.FC<HeaderProps> = ({ onViewChange, currentView }) => {
  const navItems = [
    { label: 'Listings', view: 'Home' },
    { label: 'Concierge', view: 'Concierge' },
    { label: 'Experience', view: 'Experience' }
  ];

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => onViewChange('Home')}
          >
            <div className="bg-indigo-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
              <i className="fas fa-bed text-white text-xl"></i>
            </div>
            <span className="text-2xl font-bold tracking-tight text-gray-900">
              Dream<span className="text-indigo-600">Stay</span>
            </span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map(item => (
              <button 
                key={item.label}
                onClick={() => onViewChange(item.view)}
                className={`font-medium transition-colors ${
                  currentView === item.view ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => onViewChange('Login')}
              className={`hidden sm:block font-medium hover:underline decoration-indigo-600 underline-offset-4 ${
                currentView === 'Login' ? 'text-indigo-600 underline' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Log In
            </button>
            <button 
              onClick={() => onViewChange('Signup')}
              className={`px-5 py-2.5 rounded-full font-semibold transition-all shadow-md hover:shadow-lg active:scale-95 ${
                currentView === 'Signup' 
                  ? 'bg-amber-400 text-gray-900' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
