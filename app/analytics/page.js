'use client';

import { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, PieChart, LineChart, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Header from '../../components/Header';

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    async function load() {
      try {
        const [distRes, featRes, statsRes] = await Promise.all([
          fetch('/api/analytics/distributions'),
          fetch('/api/analytics/feature-importance'),
          fetch('/api/stats')
        ]);
        const dist = await distRes.json();
        const feat = await featRes.json();
        const stats = await statsRes.json();
        const monthlyTrends = [
          { month: 'Tenure 0-12', churn: dist.churnByTenure.find(d => d.range === '0-12 months')?.value || 0 },
          { month: 'Tenure 13-24', churn: dist.churnByTenure.find(d => d.range === '13-24 months')?.value || 0 },
          { month: 'Tenure 25-36', churn: dist.churnByTenure.find(d => d.range === '25-36 months')?.value || 0 },
          { month: 'Tenure 37+', churn: dist.churnByTenure.find(d => d.range === '37+ months')?.value || 0 }
        ];
        const churnByContract = dist.churnByContract || [];
        const churnByPayment = dist.churnByPayment || [];
        const churnByTenure = dist.churnByTenure || [];

        const topContract = churnByContract.reduce((a, b) => (b.value > (a?.value || -1) ? b : a), null);
        const lowContract = churnByContract.reduce((a, b) => (a && a.value < b.value ? a : b), topContract);
        const topPayment = churnByPayment.reduce((a, b) => (b.value > (a?.value || -1) ? b : a), null);
        const lowPayment = churnByPayment.reduce((a, b) => (a && a.value < b.value ? a : b), topPayment);
        const topTenure = churnByTenure.reduce((a, b) => (b.value > (a?.value || -1) ? b : a), null);
        const lowTenure = churnByTenure.reduce((a, b) => (a && a.value < b.value ? a : b), topTenure);

        setData({
          churnByContract,
          churnByPayment,
          churnByTenure,
          monthlyTrends,
          featureImportance: feat.feature_importance || [],
          accuracy: feat.accuracy || stats.churnRate,
          insights: {
            contract: topContract && lowContract ? {
              top: `${topContract.type} has highest churn at ${topContract.value}%`,
              low: `${lowContract.type} has lowest churn at ${lowContract.value}%`
            } : null,
            payment: topPayment && lowPayment ? {
              top: `${topPayment.method} shows highest churn at ${topPayment.value}%`,
              low: `${lowPayment.method} shows lowest churn at ${lowPayment.value}%`
            } : null,
            tenure: topTenure && lowTenure ? {
              top: `${topTenure.range} bucket has highest churn at ${topTenure.value}%`,
              low: `${lowTenure.range} bucket has lowest churn at ${lowTenure.value}%`
            } : null
          }
        });
      } catch (e) {}
      setLoading(false);
    }
    load();
  }, []);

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
          <h1 className="text-2xl font-bold text-gray-800">Analytics Dashboard</h1>
          <div className="flex space-x-2">
            <button 
              className={`px-4 py-2 rounded-lg ${activeTab === 'overview' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button 
              className={`px-4 py-2 rounded-lg ${activeTab === 'trends' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              onClick={() => setActiveTab('trends')}
            >
              Trends
            </button>
            <button 
              className={`px-4 py-2 rounded-lg ${activeTab === 'segments' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              onClick={() => setActiveTab('segments')}
            >
              Segments
            </button>
          </div>
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 animate-fade-in">
            <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Churn by Contract Type</h3>
                <p className="text-xs text-gray-500">Short-term contracts show higher churn rates</p>
              </div>
              <div className="space-y-4">
                {(data?.churnByContract || []).map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">{item.type}</span>
                      <span className="text-sm font-medium">{item.value}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-600 h-2 rounded-full" 
                        style={{ width: `${item.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              {(!data?.churnByContract || data.churnByContract.length === 0) ? (
                <div className="mt-4 text-xs text-gray-500">No contract analytics data available.</div>
              ) : (
                data?.insights?.contract && (
                  <div className="mt-4 text-sm text-gray-700">
                    <div>{data.insights.contract.top}</div>
                    <div className="text-gray-500">{data.insights.contract.low}</div>
                  </div>
                )
              )}
            </div>

            <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
                  <PieChart className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Churn by Payment Method</h3>
                <p className="text-xs text-gray-500">Electronic check correlates with higher churn</p>
              </div>
              <div className="space-y-4">
                {(data?.churnByPayment || []).map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">{item.method}</span>
                      <span className="text-sm font-medium">{item.value}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-600 h-2 rounded-full" 
                        style={{ width: `${item.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              {(!data?.churnByPayment || data.churnByPayment.length === 0) ? (
                <div className="mt-4 text-xs text-gray-500">No payment analytics data available.</div>
              ) : (
                data?.insights?.payment && (
                  <div className="mt-4 text-sm text-gray-700">
                    <div>{data.insights.payment.top}</div>
                    <div className="text-gray-500">{data.insights.payment.low}</div>
                  </div>
                )
              )}
            </div>

            <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
                  <LineChart className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Churn by Tenure</h3>
                <p className="text-xs text-gray-500">Early months carry higher churn risk</p>
              </div>
              <div className="space-y-4">
                {(data?.churnByTenure || []).map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-600">{item.range}</span>
                      <span className="text-sm font-medium">{item.value}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-600 h-2 rounded-full" 
                        style={{ width: `${item.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              {(!data?.churnByTenure || data.churnByTenure.length === 0) ? (
                <div className="mt-4 text-xs text-gray-500">No tenure analytics data available.</div>
              ) : (
                data?.insights?.tenure && (
                  <div className="mt-4 text-sm text-gray-700">
                    <div>{data.insights.tenure.top}</div>
                    <div className="text-gray-500">{data.insights.tenure.low}</div>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {activeTab === 'trends' && (
          <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100 animate-fade-in">
            <div className="flex items-center mb-4">
              <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Monthly Churn Trends</h3>
            </div>
            <div className="grid grid-cols-6 gap-4">
              {(data?.monthlyTrends || []).map((item, index) => (
                <div key={index} className="text-center">
                  <div className="mb-2">
                    <div className="relative pt-1">
                      <div className="flex mb-2 items-center justify-between">
                        <div>
                          <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-primary-600 bg-primary-50">
                            {item.month}
                          </span>
                        </div>
                      </div>
                      <div className="flex h-24 items-end">
                        <div className="w-6 bg-red-500 rounded-t-lg mx-auto" style={{ height: `${item.churn}%` }}></div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">{item.churn}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'segments' && (
          <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">High Churn Segments</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center p-3 bg-red-50 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>Month-to-month contract + Electronic check payment</span>
                </li>
                <li className="flex items-center p-3 bg-red-50 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>No online security + No tech support</span>
                </li>
                <li className="flex items-center p-3 bg-red-50 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>Fiber optic internet + Less than 12 months tenure</span>
                </li>
                <li className="flex items-center p-3 bg-red-50 rounded-lg">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                  <span>High monthly charges + No multiple lines</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-soft p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-lg bg-primary-50 text-primary-600 mr-3">
                  <ArrowDownRight className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Low Churn Segments</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>Two-year contract + Bank transfer payment</span>
                </li>
                <li className="flex items-center p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>Online security + Tech support + Backup</span>
                </li>
                <li className="flex items-center p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>DSL internet + More than 36 months tenure</span>
                </li>
                <li className="flex items-center p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span>Paperless billing + Credit card payment</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-sm text-gray-600">
            <span className="font-medium">Summary:</span> Early-tenure customers on month-to-month contracts and electronic check payment show elevated churn. Consider incentives and service upgrades to reduce risk.
          </div>
          </>
        )}
      </div>
    </div>
  );
}
