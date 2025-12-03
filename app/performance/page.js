'use client';

import { useState, useEffect } from 'react';
import { Activity, Target, Award, TrendingUp, CheckCircle } from 'lucide-react';
import Header from '../../components/Header';

export default function Performance() {
  const [data, setData] = useState({
    accuracy: 0,
    improvementRate: 0,
    precision: 0,
    recall: 0,
    f1Score: 0,
    auc: 0,
    predictionsCount: 0,
    successfulPredictions: 0,
    weeklyMetrics: [],
    hitl: { meanDelta: 0, flipRate: 0, count: 0 }
  });
  const [loading, setLoading] = useState(true);
  const [timeRange] = useState('month');

  useEffect(() => {
    async function load() {
      try {
        const perfRes = await fetch(`/api/performance?range=month`);
        const perf = await perfRes.json();
        const hitlRes = await fetch('/api/performance/hitl');
        const hitl = await hitlRes.json();
        setData({
          accuracy: perf.accuracyProxy,
          precision: perf.precision || 0,
          recall: perf.recall || 0,
          f1Score: perf.f1 || 0,
          auc: perf.auc || 0,
          predictionsCount: perf.count,
          successfulPredictions: Math.round((perf.accuracyProxy / 100) * perf.count),
          improvementRate: hitl.meanDelta ? (hitl.meanDelta * 100).toFixed(1) : 0,
          weeklyMetrics: perf.items.slice(0, 4).map((i, idx) => ({ week: `Item ${idx + 1}`, accuracy: (i.churn_probability * 100).toFixed(1), predictions: 1 })),
          hitl
        });
      } catch (e) {}
      setLoading(false);
    }
    load();
  }, [timeRange]);

  if (loading) {
    return (
      <div>
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center py-12">
            <div className="relative">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <div className="absolute inset-0 bg-gradient-primary rounded-full opacity-20 animate-pulse-slow"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
              <Activity className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Model Performance</h1>
          </div>
          <div className="px-4 py-2 rounded-lg bg-primary-50 text-primary-700">Month</div>
        </div>

        {/* Key Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-fade-in">
          <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Accuracy</h3>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-800">{(data?.accuracy || 0)}%</p>
                <p className="text-sm text-green-600 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +{(data?.improvementRate ?? 0)}% from last {timeRange}
                </p>
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-primary-200 flex items-center justify-center">
                <div className="text-sm font-semibold text-primary-600">{(data?.accuracy || 0)}%</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Precision</h3>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-800">{(data?.precision || 0)}%</p>
                <p className="text-sm text-green-600 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +8.2% from last {timeRange}
                </p>
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-primary-200 flex items-center justify-center">
                <div className="text-sm font-semibold text-primary-600">{(data?.precision || 0)}%</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Recall</h3>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-800">{(data?.recall || 0)}%</p>
                <p className="text-sm text-green-600 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +5.7% from last {timeRange}
                </p>
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-primary-200 flex items-center justify-center">
                <div className="text-sm font-semibold text-primary-600">{(data?.recall || 0)}%</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">F1 Score</h3>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-bold text-gray-800">{(data?.f1Score || 0)}%</p>
                <p className="text-sm text-green-600 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +6.8% from last {timeRange}
                </p>
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-primary-200 flex items-center justify-center">
                <div className="text-sm font-semibold text-primary-600">{(data?.f1Score || 0)}%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Performance */}
        <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100 mb-8 animate-fade-in">
          <div className="flex items-center mb-6">
            <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Weekly Performance Metrics</h3>
          </div>
          
          <div className="grid grid-cols-4 gap-6">
            {(data?.weeklyMetrics || []).map((week, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 hover:bg-primary-50 transition-colors">
                <h4 className="font-medium text-gray-700 mb-2">{week.week}</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-gray-500">Accuracy</span>
                      <span className="text-xs font-medium">{week.accuracy}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-primary-600 h-1.5 rounded-full" 
                        style={{ width: `${week.accuracy}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-gray-500">Predictions</span>
                      <span className="text-xs font-medium">{week.predictions}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-primary-600 h-1.5 rounded-full" 
                        style={{ width: `${(week.predictions / 350) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prediction Success Rate */}
        <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100 animate-fade-in">
          <div className="flex items-center mb-6">
            <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Prediction Success Rate</h3>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <div className="text-center">
                <p className="text-4xl font-bold text-gray-800">{data?.predictionsCount || 0}</p>
                <p className="text-sm text-gray-500">Total Predictions</p>
              </div>
              <div className="mt-6 text-center">
                <p className="text-4xl font-bold text-green-600">{data?.successfulPredictions || 0}</p>
                <p className="text-sm text-gray-500">Successful Predictions</p>
              </div>
            </div>
            
            <div className="relative w-48 h-48">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary-600">
                    {data?.predictionsCount ? Math.round((data.successfulPredictions / data.predictionsCount) * 100) : 0}%
                  </p>
                  <p className="text-sm text-gray-500">Success Rate</p>
                </div>
              </div>
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  fill="none" 
                  stroke="#E2E8F0" 
                  strokeWidth="10"
                />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  fill="none" 
                  stroke="#4F46E5" 
                  strokeWidth="10"
                  strokeDasharray={`${data?.predictionsCount ? (2 * Math.PI * 40 * (data.successfulPredictions / data.predictionsCount)) : 0} ${data?.predictionsCount ? (2 * Math.PI * 40 * (1 - data.successfulPredictions / data.predictionsCount)) : (2 * Math.PI * 40)}`}
                  strokeDashoffset={2 * Math.PI * 40 * 0.25}
                  transform="rotate(-90 50 50)"
                />
              </svg>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary-600 rounded-full mr-2"></div>
                <span className="text-sm text-gray-600">Successful Predictions</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-300 rounded-full mr-2"></div>
                <span className="text-sm text-gray-600">Failed Predictions</span>
              </div>
              <div className="pt-4">
                <p className="text-sm text-gray-600">
                  AUC Score: <span className="font-medium">{data?.auc || 0}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* HITL Impact */}
        <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100 mt-8 animate-fade-in">
          <div className="flex items-center mb-6">
            <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">HITL Impact (Before vs After)</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Mean Probability Delta</p>
              <p className="text-2xl font-bold text-gray-800">{data.hitl?.meanDelta ? (data.hitl.meanDelta * 100).toFixed(1) + '%' : '0%'}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Flip Rate</p>
              <p className="text-2xl font-bold text-gray-800">{data.hitl?.flipRate ? data.hitl.flipRate + '%' : '0%'}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500">Overrides Count</p>
              <p className="text-2xl font-bold text-gray-800">{data.hitl?.count || 0}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
