'use client';

import { useState, useEffect } from 'react';
import ChurnPredictionForm from '../components/ChurnPredictionForm';
import PredictionResult from '../components/PredictionResult';
import Dashboard from '../components/Dashboard';
import LoadingSpinner from '../components/LoadingSpinner';
import ProtectedRoute from '../components/ProtectedRoute';

export default function Home() {
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showDashboard, setShowDashboard] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [lastInput, setLastInput] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrediction = async (customerData) => {
    setLoading(true);
    setError(null);
    setLastInput(customerData);
    
    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(customerData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to get prediction');
      }

      const result = await response.json();
      setPrediction(result);
    } catch (err) {
      console.error('Prediction error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetPrediction = () => {
    setPrediction(null);
    setError(null);
    setLastInput(null);
  };

  return (
    <ProtectedRoute requireApproval={true}>
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section with Enhanced Animations */}
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative">
              {/* Animated background elements */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
                <div className="absolute top-0 right-1/4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '2s'}}></div>
                <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '4s'}}></div>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-gradient mb-6 animate-fade-in">
                Telecom Churn Predictor
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 animate-fade-in" style={{animationDelay: '0.2s'}}>
                Predict customer churn probability using advanced machine learning
              </p>
              
              {/* Enhanced Navigation Buttons */}
              <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in" style={{animationDelay: '0.4s'}}>
                <button
                  onClick={() => setShowDashboard(false)}
                  className={`btn-primary btn-animated flex items-center justify-center gap-2 hover-lift ${!showDashboard ? 'shadow-glow' : ''}`}
                >
                  <span className="text-lg">🎯</span>
                  Predict Churn
                </button>
                <button
                  onClick={() => setShowDashboard(true)}
                  className={`btn-secondary btn-animated flex items-center justify-center gap-2 hover-lift ${showDashboard ? 'shadow-glow' : ''}`}
                >
                  <span className="text-lg">📊</span>
                  View Dashboard
                </button>
              </div>
            </div>
          </div>

          {/* Main Content with Enhanced Layout */}
          {!showDashboard ? (
            <div id="predict" className="grid lg:grid-cols-2 gap-8 animate-fade-in" style={{animationDelay: '0.6s'}}>
              {/* Enhanced Prediction Form */}
              <div className="card-interactive animate-slide-in-left">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-medium">
                    <span className="text-2xl">👤</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Customer Information
                  </h2>
                </div>
                <ChurnPredictionForm 
                  onSubmit={handlePrediction}
                  onReset={resetPrediction}
                  disabled={loading}
                />
              </div>

              {/* Enhanced Results Section */}
              <div className="card-interactive animate-slide-in-right">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-success rounded-xl flex items-center justify-center shadow-medium">
                    <span className="text-2xl">📈</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Prediction Results
                  </h2>
                </div>
                
                {loading && (
                  <div className="flex flex-col items-center justify-center py-16">
                    <div className="relative">
                      <LoadingSpinner />
                      <div className="absolute inset-0 bg-gradient-primary rounded-full opacity-20 animate-pulse-slow"></div>
                    </div>
                    <p className="mt-4 text-lg text-gray-600 animate-pulse-slow">
                      Analyzing customer data...
                    </p>
                  </div>
                )}

                {error && (
                  <div className="bg-gradient-danger rounded-2xl p-6 shadow-medium animate-fade-in">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">⚠️</span>
                      <h3 className="text-lg font-semibold text-white">Error</h3>
                    </div>
                    <p className="text-white/90 font-medium">{error}</p>
                    <p className="text-white/70 text-sm mt-2">
                      Make sure the backend server is running on port 3001 and the model is trained.
                    </p>
                  </div>
                )}

                {prediction && !loading && (
                  <div className="animate-scale-in">
                    <PredictionResult prediction={prediction} inputData={lastInput} />
                  </div>
                )}

                {!prediction && !loading && !error && (
                  <div className="text-center py-16 animate-fade-in">
                    <div className="text-8xl mb-6 animate-float">📊</div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">
                      Ready for Prediction
                    </h3>
                    <p className="text-gray-500">
                      Enter customer information to get churn prediction
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="animate-fade-in">
              <Dashboard />
            </div>
          )}

          {/* Enhanced Footer */}
          <div className="mt-16 text-center animate-fade-in" style={{animationDelay: '0.8s'}}>
            <div className="card-glass max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                🚀 Powered by Advanced Machine Learning
              </h3>
              <p className="text-gray-600">
                Real-time predictions with 87%+ accuracy using Random Forest algorithms
              </p>
            </div>
          </div>
        </div>
      </main>
    </ProtectedRoute>
  );
}