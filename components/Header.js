'use client';

import { useState, useEffect } from 'react';
import { Menu, X, BarChart3, TrendingUp, Users, Activity, Shield, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout, isAdmin, isCompany, isApproved } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-md shadow-medium border-b border-gray-200' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3 hover-lift">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-medium">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">ChurnPredict</h1>
              <p className="text-xs text-gray-500">AI-Powered Analytics</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {!user ? (
              <>
                <Link href="/login" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                  Login
                </Link>
                <Link href="/register" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                  Register
                </Link>
                <Link href="/admin-login" className="flex items-center gap-1 px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                  <Shield className="w-4 h-4" />
                  Admin Login
                </Link>
              </>
            ) : (
              <>
                {isAdmin && (
                  <Link href="/admin" className="text-gray-700 hover:text-primary-600 font-medium transition-colors flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    Admin Dashboard
                  </Link>
                )}
                
                {(isCompany && isApproved) && (
                  <>
                    <Link href="/" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                      Dashboard
                    </Link>
                    <Link href="/#predict" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                      Predict Churn
                    </Link>
                    <Link href="/analytics" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                      Analytics
                    </Link>
                    <Link href="/customers" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                      Customers
                    </Link>
                    <Link href="/performance" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                      Performance
                    </Link>
                  </>
                )}
                
                <button 
                  onClick={logout}
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors flex items-center gap-1"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            )}
            {/* Status Indicator */}
            <div className="flex items-center gap-2 px-3 py-1 bg-success-100 rounded-full">
              <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse-slow"></div>
              <span className="text-xs font-medium text-success-700">Live</span>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 hover-lift"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white shadow-lg border-t border-gray-200 p-4">
            <nav className="flex flex-col space-y-4">
              {!user ? (
                <>
                  <Link href="/login" className="text-gray-700 hover:text-primary-600 font-medium transition-colors p-2">
                    Login
                  </Link>
                  <Link href="/register" className="text-gray-700 hover:text-primary-600 font-medium transition-colors p-2">
                    Register
                  </Link>
                  <Link href="/admin-login" className="flex items-center gap-1 p-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors">
                    <Shield className="w-4 h-4" />
                    Admin Login
                  </Link>
                </>
              ) : (
                <>
                  {isAdmin && (
                    <Link href="/admin" className="text-gray-700 hover:text-primary-600 font-medium transition-colors p-2 flex items-center gap-1">
                      <Shield className="w-4 h-4" />
                      Admin Dashboard
                    </Link>
                  )}
                  
                  {(isCompany && isApproved) && (
                    <>
                      <Link href="/" className="text-gray-700 hover:text-primary-600 font-medium transition-colors p-2">
                        Dashboard
                      </Link>
                      <Link href="/#predict" className="text-gray-700 hover:text-primary-600 font-medium transition-colors p-2">
                        Predict Churn
                      </Link>
                      <Link href="/analytics" className="text-gray-700 hover:text-primary-600 font-medium transition-colors p-2">
                        Analytics
                      </Link>
                      <Link href="/customers" className="text-gray-700 hover:text-primary-600 font-medium transition-colors p-2">
                        Customers
                      </Link>
                      <Link href="/performance" className="text-gray-700 hover:text-primary-600 font-medium transition-colors p-2">
                        Performance
                      </Link>
                    </>
                  )}
                  
                  <button 
                    onClick={logout}
                    className="text-gray-700 hover:text-primary-600 font-medium transition-colors p-2 flex items-center gap-1"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}