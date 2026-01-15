
import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import PropertyCard from './components/PropertyCard';
import { PROPERTIES } from './constants';
import { FilterState, Property } from './types';

type View = 'Home' | 'Login' | 'Signup' | 'Experience' | 'Concierge';
type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('Home');
  const [sortOption, setSortOption] = useState<SortOption>('default');
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    city: '',
    propertyType: '',
    minPrice: 0,
    maxPrice: 100000
  });

  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showNotification = (message: string, type: 'success' | 'info' = 'info') => {
    setNotification({ message, type });
  };

  const filteredAndSortedProperties = useMemo(() => {
    let result = PROPERTIES.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(filters.search.toLowerCase()) || 
                            p.location.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCity = !filters.city || p.city === filters.city;
      const matchesType = !filters.propertyType || p.type === filters.propertyType;
      const matchesPrice = p.pricePerNight <= filters.maxPrice;
      
      return matchesSearch && matchesCity && matchesType && matchesPrice;
    });

    switch (sortOption) {
      case 'price-asc':
        return [...result].sort((a, b) => a.pricePerNight - b.pricePerNight);
      case 'price-desc':
        return [...result].sort((a, b) => b.pricePerNight - a.pricePerNight);
      case 'rating-desc':
        return [...result].sort((a, b) => b.rating - a.rating);
      default:
        return result;
    }
  }, [filters, sortOption]);

  const handleBook = (id: string) => {
    const property = PROPERTIES.find(p => p.id === id);
    showNotification(`Booking requested for ${property?.title}! Our concierge will contact you shortly.`, 'success');
  };

  const handleAuthSuccess = (msg: string) => {
    showNotification(msg, 'success');
    setCurrentView('Home');
  };

  // Views
  const renderHome = () => (
    <>
      <section className="relative h-[650px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Luxury Indian Palace"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <span className="inline-block bg-white/20 backdrop-blur-md text-white px-5 py-2 rounded-full text-xs font-bold tracking-[0.2em] uppercase mb-8 border border-white/30 animate-pulse">
            Incredible India Luxe
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 drop-shadow-2xl leading-tight">
            Discover India's Most <br/>
            <span className="text-amber-400 italic">Extraordinary</span> Escapes.
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-2xl mx-auto mb-12 font-medium drop-shadow-md">
            From regal palaces in Rajasthan to sun villas in Goa.
          </p>
          <button 
            onClick={() => {
              const el = document.getElementById('listings');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-gray-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-400 hover:scale-105 transition-all shadow-xl"
          >
            Explore Listings
          </button>
        </div>
      </section>

      <main id="listings" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FilterBar filters={filters} setFilters={setFilters} />

        <div className="mt-24 mb-12 flex flex-col md:flex-row justify-between items-end gap-4 border-b border-gray-100 pb-8">
          <div>
            <span className="text-indigo-600 font-bold tracking-widest uppercase text-xs">Curated Selection</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2">Recommended Stays</h2>
            <p className="text-gray-500 mt-2 font-medium">Found {filteredAndSortedProperties.length} handpicked properties across India</p>
          </div>
          <div className="flex gap-3">
            <div className="relative group">
              <select 
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as SortOption)}
                className="appearance-none flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-gray-100 bg-white hover:border-indigo-600 hover:text-indigo-600 font-bold transition-all shadow-sm active:scale-95 cursor-pointer pr-10"
              >
                <option value="default">Default Sorting</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Rated</option>
              </select>
              <i className="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400"></i>
            </div>
            <button 
              onClick={() => showNotification('Advanced filter panel is active via search bar above.')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-gray-100 bg-white hover:border-indigo-600 hover:text-indigo-600 font-bold transition-all shadow-sm active:scale-95"
            >
              <i className="fas fa-sliders-h"></i> Filters
            </button>
          </div>
        </div>

        {filteredAndSortedProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredAndSortedProperties.map(property => (
              <PropertyCard 
                key={property.id} 
                property={property} 
                onBook={handleBook}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-gray-200 shadow-sm">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-map-marked-alt text-gray-300 text-4xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">No matches found</h3>
            <p className="text-gray-500 mt-2 max-w-sm mx-auto">Try expanding your search or changing location to explore other luxury options.</p>
            <button 
              onClick={() => setFilters({ search: '', city: '', propertyType: '', minPrice: 0, maxPrice: 100000 })}
              className="mt-8 bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
            >
              Explore All India
            </button>
          </div>
        )}
      </main>
    </>
  );

  const renderLogin = () => (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl max-w-md w-full border border-gray-100">
        <h2 className="text-3xl font-black mb-2 text-gray-900">Welcome Back</h2>
        <p className="text-gray-500 mb-8 font-medium">Please enter your details to sign in.</p>
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleAuthSuccess('Successfully logged in!'); }}>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Email Address</label>
            <input required type="email" placeholder="Lochan@luxury.com" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-indigo-600 outline-none transition-all" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Password</label>
            <input required type="password" placeholder="••••••••" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-indigo-600 outline-none transition-all" />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl active:scale-95">
            Log In
          </button>
        </form>
        <p className="mt-8 text-center text-gray-500 font-medium">
          Don't have an account? <button onClick={() => setCurrentView('Signup')} className="text-indigo-600 font-bold hover:underline">Sign up</button>
        </p>
      </div>
    </div>
  );

  const renderSignup = () => (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl max-w-md w-full border border-gray-100">
        <h2 className="text-3xl font-black mb-2 text-gray-900">Join DreamStay</h2>
        <p className="text-gray-500 mb-8 font-medium">Create your account for elite access.</p>
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleAuthSuccess('Account created successfully!'); }}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">First Name</label>
              <input required type="text" placeholder="Lochan" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-indigo-600 outline-none transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Last Name</label>
              <input required type="text" placeholder="Patel" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-indigo-600 outline-none transition-all" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Email Address</label>
            <input required type="email" placeholder="Lochan@luxury.com" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-indigo-600 outline-none transition-all" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Password</label>
            <input required type="password" placeholder="••••••••" className="w-full px-5 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-indigo-600 outline-none transition-all" />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl active:scale-95">
            Create Account
          </button>
        </form>
        <p className="mt-8 text-center text-gray-500 font-medium">
          Already a member? <button onClick={() => setCurrentView('Login')} className="text-indigo-600 font-bold hover:underline">Log in</button>
        </p>
      </div>
    </div>
  );

  const renderExperience = () => (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <span className="text-indigo-600 font-black tracking-widest uppercase text-xs">Unforgettable Moments</span>
        <h2 className="text-5xl font-black text-gray-900 mt-2">Curated Experiences</h2>
        <p className="text-gray-500 mt-4 text-xl max-w-2xl mx-auto">Beyond just a stay, we offer journeys that stay with you forever.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          { title: 'Royal Desert Safari', img: 'https://images.unsplash.com/photo-1452251846269-8fe26a47f8a1?auto=format&fit=crop&q=80&w=800', price: '₹12,000', loc: 'Jaisalmer' },
          { title: 'Private Backwater Cruise', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=800', price: '₹15,000', loc: 'Alleppey' },
          { title: 'Himalayan Yoga Retreat', img: 'https://images.unsplash.com/photo-1545208393-2160291ba8ad?auto=format&fit=crop&q=80&w=800', price: '₹8,500', loc: 'Rishikesh' },
          { title: 'Mumbai Skyline Dinner', img: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=800', price: '₹22,000', loc: 'Mumbai' },
          { title: 'Tea Estate Heritage Walk', img: 'https://images.unsplash.com/photo-1597485300057-0744e2629f1b?auto=format&fit=crop&q=80&w=800', price: '₹5,000', loc: 'Munnar' },
          { title: 'Goan Beach Bonfire', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800', price: '₹9,000', loc: 'Goa' },
        ].map(exp => (
          <div key={exp.title} className="group relative rounded-[2rem] overflow-hidden shadow-xl aspect-square cursor-pointer hover:scale-105 transition-all">
            <img src={exp.img} className="w-full h-full object-cover group-hover:opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">{exp.loc}</span>
              <h3 className="text-white text-2xl font-bold mb-1">{exp.title}</h3>
              <p className="text-white/80 font-medium">Starting from {exp.price}</p>
              <button onClick={() => showNotification(`Booking ${exp.title}...`)} className="mt-4 bg-white text-gray-900 py-3 rounded-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity">Book Experience</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderConcierge = () => (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-gray-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50"></div>
        <div className="relative z-10">
          <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center mb-8 shadow-xl shadow-indigo-600/30">
            <i className="fas fa-concierge-bell text-white text-3xl"></i>
          </div>
          <h2 className="text-5xl font-black text-gray-900 mb-6">Elite Concierge Service</h2>
          <p className="text-gray-500 text-xl leading-relaxed mb-10">
            Our 24/7 dedicated concierge team handles everything from private aviation and yacht charters to exclusive table reservations and personalized tours.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              { icon: 'fa-plane', title: 'Private Charters', desc: 'Arrive in style with our global aviation network.' },
              { icon: 'fa-utensils', title: 'Michelin Dining', desc: 'Secure the most coveted tables in any city.' },
              { icon: 'fa-car-side', title: 'Luxury Fleet', desc: 'Rolls Royce and Bentley transfers available.' },
              { icon: 'fa-shield-halved', title: 'Security', desc: 'Professional close protection services.' },
            ].map(item => (
              <div key={item.title} className="flex gap-5 items-start">
                <div className="w-12 h-12 shrink-0 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <form className="bg-gray-50 p-8 rounded-[2rem] space-y-4" onSubmit={(e) => { e.preventDefault(); showNotification('Service request sent! Your personal assistant will call you.', 'success'); }}>
            <h4 className="font-bold text-lg mb-2">Request Assistance</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input required type="text" placeholder="Full Name" className="px-5 py-4 rounded-xl border-transparent focus:border-indigo-600 outline-none w-full" />
              <input required type="tel" placeholder="Phone Number" className="px-5 py-4 rounded-xl border-transparent focus:border-indigo-600 outline-none w-full" />
            </div>
            <textarea required rows={4} placeholder="How can we make your stay extraordinary?" className="px-5 py-4 rounded-xl border-transparent focus:border-indigo-600 outline-none w-full"></textarea>
            <button type="submit" className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-indigo-600 transition-all shadow-xl">Send Request</button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pb-20 bg-gray-50/50 transition-all duration-500">
      {notification && (
        <div className="fixed top-20 right-4 z-[100] animate-bounce-in">
          <div className={`px-6 py-4 rounded-2xl shadow-2xl backdrop-blur-md border flex items-center gap-3 ${
            notification.type === 'success' ? 'bg-green-500/90 text-white border-green-400' : 'bg-indigo-600/90 text-white border-indigo-400'
          }`}>
            <i className={`fas ${notification.type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}`}></i>
            <span className="font-bold">{notification.message}</span>
          </div>
        </div>
      )}

      <Header 
        onViewChange={(v) => { setCurrentView(v as View); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
        currentView={currentView}
      />
      
      {currentView === 'Home' && renderHome()}
      {currentView === 'Login' && renderLogin()}
      {currentView === 'Signup' && renderSignup()}
      {currentView === 'Experience' && renderExperience()}
      {currentView === 'Concierge' && renderConcierge()}

      <footer className="mt-32 bg-[#0a0a0b] py-20 text-white rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="col-span-1 md:col-span-1">
              <div 
                className="flex items-center gap-3 mb-8 cursor-pointer group"
                onClick={() => { setCurrentView('Home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              >
                <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                  <i className="fas fa-gem text-white text-xl"></i>
                </div>
                <span className="text-2xl font-bold tracking-tight">
                  Dream<span className="text-indigo-500">Stay</span>
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-8 text-lg">
                Crafting luxury travel experiences across India's most breathtaking landscapes.
              </p>
              <div className="flex gap-5">
                {['instagram', 'twitter', 'facebook', 'linkedin'].map(social => (
                  <button 
                    key={social} 
                    onClick={() => showNotification(`${social} functionality coming soon!`)}
                    className="w-12 h-12 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-600 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <i className={`fab fa-${social} text-lg`}></i>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8 text-indigo-400">Discover India</h4>
              <ul className="space-y-5 text-gray-400 font-medium">
                {['Rajasthan Palaces', 'Goa Beachfronts', 'Kerala Backwaters', 'Himalayan Retreats'].map(item => (
                  <li key={item}>
                    <button onClick={() => { setCurrentView('Home'); setFilters(f => ({ ...f, search: item.split(' ')[0] })); }} className="hover:text-white transition-colors text-left">{item}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8 text-indigo-400">Company</h4>
              <ul className="space-y-5 text-gray-400 font-medium">
                {['Our Story', 'Host a Property', 'Elite Rewards', '24/7 Concierge'].map(item => (
                  <li key={item}>
                    <button onClick={() => showNotification(`${item} functionality coming soon!`)} className="hover:text-white transition-colors text-left">{item}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8 text-indigo-400">Luxe Newsletter</h4>
              <p className="text-gray-400 mb-8 font-medium">Subscribe for early access to our Heritage Collections.</p>
              <form onSubmit={(e) => { e.preventDefault(); showNotification('Subscribed successfully!', 'success'); }} className="space-y-4">
                <input 
                  required
                  type="email" 
                  placeholder="Your luxury email" 
                  className="w-full bg-gray-900 border border-gray-800 rounded-xl px-5 py-4 focus:ring-2 focus:ring-indigo-600 outline-none transition-all placeholder:text-gray-600 text-white"
                />
                <button 
                  type="submit"
                  className="w-full bg-indigo-600 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
                >
                  Join The Inner Circle
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-gray-900 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm font-medium">
            <p>&copy; 2024 DreamStay India. A member of the Luxury Travel Group.</p>
            <div className="flex gap-8 mt-6 md:mt-0">
              <button onClick={() => showNotification('Terms functionality coming soon!')} className="hover:text-gray-300">Terms</button>
              <button onClick={() => showNotification('Privacy functionality coming soon!')} className="hover:text-gray-300">Privacy</button>
              <button onClick={() => showNotification('Currency Settings functionality coming soon!')} className="hover:text-gray-300">INR Settings</button>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 1; }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .animate-bounce-in {
          animation: bounce-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
      `}</style>
    </div>
  );
};

export default App;
