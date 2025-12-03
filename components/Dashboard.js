'use client';

import { useState, useEffect } from 'react';
import { BarChart3, Users, TrendingUp, AlertTriangle, CheckCircle, Activity, Target, Zap, Shield, Globe, DollarSign, Clock, Star, FileText } from 'lucide-react';
import Link from 'next/link';
import jsPDF from 'jspdf';

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    // Simulate loading dashboard data
    setTimeout(() => {
      setDashboardData({
        totalCustomers: 15000,
        churnRate: 26.5,
        avgTenure: 32.4,
        avgMonthlyCharges: 64.8,
        predictionsToday: 45,
        accuracy: 87.3,
        highRiskCustomers: 2340,
        mediumRiskCustomers: 4560,
        lowRiskCustomers: 8100,
        // Features from dataset
        features: [
          { name: 'Contract Type', value: 'Month-to-month' },
          { name: 'Payment Method', value: 'Electronic check' },
          { name: 'Internet Service', value: 'Fiber optic' },
          { name: 'Online Security', value: 'No' },
          { name: 'Tech Support', value: 'No' }
        ],
        monthlyTrends: [
          { month: 'Jan', churnRate: 24.2 },
          { month: 'Feb', churnRate: 25.1 },
          { month: 'Mar', churnRate: 26.8 },
          { month: 'Apr', churnRate: 25.9 },
          { month: 'May', churnRate: 26.5 },
          { month: 'Jun', churnRate: 26.5 }
        ],
        topRiskFactors: [
          { factor: 'Month-to-month contract', impact: 0.85 },
          { factor: 'Electronic check payment', impact: 0.72 },
          { factor: 'High monthly charges', impact: 0.68 },
          { factor: 'No online security', impact: 0.65 },
          { factor: 'Short tenure', impact: 0.58 }
        ]
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="relative">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          <div className="absolute inset-0 bg-gradient-primary rounded-full opacity-20 animate-pulse-slow"></div>
        </div>
        <span className="ml-3 text-gray-600 animate-pulse-slow">Loading dashboard...</span>
      </div>
    );
  }

  return (
    <div className={`space-y-8 animate-fade-in ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Header */}
      <div className="text-center">
        <h2 className="text-4xl font-bold text-gradient mb-2 animate-fade-in">Analytics Dashboard</h2>
        <p className="text-xl text-gray-600 animate-fade-in" style={{animationDelay: '0.2s'}}>
          Comprehensive overview of customer churn analytics
        </p>
      </div>

      {/* Features from Dataset */}
      <div className="card-interactive animate-fade-in mb-6" style={{animationDelay: '0.7s'}}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-medium">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Key Customer Features</h3>
            <p className="text-sm text-gray-500">Common traits among churning customers</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {dashboardData.features.map((feature, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-3 hover:bg-primary-50 transition-colors">
              <p className="text-sm text-gray-500">{feature.name}</p>
              <p className="font-medium text-gray-800">{feature.value}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card-interactive animate-slide-in-left" style={{animationDelay: '0.1s'}}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Customers</p>
              <p className="text-2xl font-bold text-gray-900">{dashboardData.totalCustomers.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-medium">
              <Users className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="card-interactive animate-slide-in-left" style={{animationDelay: '0.2s'}}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Churn Rate</p>
              <p className="text-2xl font-bold text-danger-600">{dashboardData.churnRate}%</p>
            </div>
            <div className="w-12 h-12 bg-gradient-danger rounded-xl flex items-center justify-center shadow-medium">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="card-interactive animate-slide-in-left" style={{animationDelay: '0.3s'}}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Model Accuracy</p>
              <p className="text-2xl font-bold text-success-600">{dashboardData.accuracy}%</p>
            </div>
            <div className="w-12 h-12 bg-gradient-success rounded-xl flex items-center justify-center shadow-medium">
              <CheckCircle className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>

        <div className="card-interactive animate-slide-in-left" style={{animationDelay: '0.4s'}}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Predictions Today</p>
              <p className="text-2xl font-bold text-primary-600">{dashboardData.predictionsToday}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-medium">
              <Activity className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Risk Distribution */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="card-interactive animate-slide-in-right" style={{animationDelay: '0.5s'}}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-warning rounded-xl flex items-center justify-center shadow-medium">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Customer Risk Distribution</h3>
              <p className="text-sm text-gray-500">Risk level breakdown</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-200 hover-lift">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse-slow"></div>
                <span className="text-sm font-medium">High Risk</span>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-red-600">{dashboardData.highRiskCustomers.toLocaleString()}</p>
                <p className="text-xs text-gray-500">
                  {((dashboardData.highRiskCustomers / dashboardData.totalCustomers) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-xl border border-yellow-200 hover-lift">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <span className="text-sm font-medium">Medium Risk</span>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-yellow-600">{dashboardData.mediumRiskCustomers.toLocaleString()}</p>
                <p className="text-xs text-gray-500">
                  {((dashboardData.mediumRiskCustomers / dashboardData.totalCustomers) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200 hover-lift">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">Low Risk</span>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-green-600">{dashboardData.lowRiskCustomers.toLocaleString()}</p>
                <p className="text-xs text-gray-500">
                  {((dashboardData.lowRiskCustomers / dashboardData.totalCustomers) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="card-interactive animate-slide-in-right" style={{animationDelay: '0.6s'}}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-medium">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Monthly Churn Trends</h3>
              <p className="text-sm text-gray-500">6-month trend analysis</p>
            </div>
          </div>
          <div className="space-y-3">
            {dashboardData.monthlyTrends.map((trend, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover-lift">
                <span className="text-sm font-medium">{trend.month}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-primary h-2 rounded-full progress-animated"
                      style={{ width: `${(trend.churnRate / 30) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{trend.churnRate}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Risk Factors */}
      <div className="card-interactive animate-fade-in" style={{animationDelay: '0.7s'}}>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-danger rounded-xl flex items-center justify-center shadow-medium">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Top Risk Factors</h3>
            <p className="text-sm text-gray-500">Key factors driving churn</p>
          </div>
        </div>
        <div className="space-y-4">
          {dashboardData.topRiskFactors.map((factor, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-200 hover-lift">
              <span className="text-sm text-gray-700 font-medium">{factor.factor}</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-danger h-2 rounded-full progress-animated"
                    style={{ width: `${factor.impact * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-danger-600">{(factor.impact * 100).toFixed(0)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Average Metrics */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card-interactive animate-scale-in" style={{animationDelay: '0.8s'}}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-warning rounded-xl flex items-center justify-center shadow-medium">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Average Tenure</h3>
              <p className="text-sm text-gray-500">Customer loyalty metric</p>
            </div>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-gradient">{dashboardData.avgTenure}</p>
            <p className="text-sm text-gray-600">months</p>
          </div>
        </div>

        <div className="card-interactive animate-scale-in" style={{animationDelay: '0.9s'}}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-success rounded-xl flex items-center justify-center shadow-medium">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Average Monthly Charges</h3>
              <p className="text-sm text-gray-500">Revenue per customer</p>
            </div>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-gradient">{dashboardData.avgMonthlyCharges}</p>
            <p className="text-sm text-gray-600">per customer</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4 animate-fade-in" style={{animationDelay: '1s'}}>
        <div className="relative inline-block">
          <button 
            className="btn-primary btn-animated flex items-center gap-2"
            onClick={() => {
              const exportMenu = document.getElementById('exportMenu');
              exportMenu.classList.toggle('hidden');
            }}
          >
            <FileText className="w-4 h-4" />
            Export Report
          </button>
            <div id="exportMenu" className="hidden absolute mt-2 w-56 bg-white rounded-md shadow-lg z-10 border border-gray-200">
            <div className="py-1">
              <button 
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                onClick={() => {
                  // Create CSV content
                  const headers = ['Metric', 'Value'];
                  const rows = [
                    ['Total Customers', dashboardData.totalCustomers],
                    ['Churn Rate', dashboardData.churnRate + '%'],
                    ['Average Tenure', dashboardData.avgTenure + ' months'],
                    ['Average Monthly Charges', dashboardData.avgMonthlyCharges],
                    ['High Risk Customers', dashboardData.highRiskCustomers],
                    ['Medium Risk Customers', dashboardData.mediumRiskCustomers],
                    ['Low Risk Customers', dashboardData.lowRiskCustomers]
                  ];
                  
                  // Add features from dataset
                  rows.push(['', '']);
                  rows.push(['Key Customer Features', '']);
                  if (dashboardData.features && Array.isArray(dashboardData.features)) {
                    dashboardData.features.forEach(feature => {
                      rows.push([feature.name, feature.value]);
                    });
                  } else {
                    rows.push(['No feature data available', '']);
                  }
            
            // Add monthly trends
            rows.push(['', '']);
            rows.push(['Monthly Trends', '']);
            dashboardData.monthlyTrends.forEach(trend => {
              rows.push([trend.month, trend.churnRate + '%']);
            });
            
            // Add risk factors
            rows.push(['', '']);
            rows.push(['Top Risk Factors', 'Impact']);
            dashboardData.topRiskFactors.forEach(factor => {
              rows.push([factor.factor, (factor.impact * 100).toFixed(0) + '%']);
            });
            
            // Convert to CSV
            const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
            
            // Create download link
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.setAttribute('href', url);
            link.setAttribute('download', 'churn_dashboard_report.csv');
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Hide the menu after export
            document.getElementById('exportMenu').classList.add('hidden');
          }}
        >
          CSV Format
        </button>
        <button 
          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
          onClick={() => {
            const doc = new jsPDF({ unit: 'pt', format: 'a4' });
            doc.setFontSize(16);
            doc.text('Churn Dashboard Report', 40, 40);
            doc.setFontSize(12);
            const lines = [
              `Total Customers: ${dashboardData.totalCustomers}`,
              `Churn Rate: ${dashboardData.churnRate}%`,
              `Average Tenure: ${dashboardData.avgTenure} months`,
              `Average Monthly Charges: ${dashboardData.avgMonthlyCharges}`,
              `High Risk Customers: ${dashboardData.highRiskCustomers}`,
              `Medium Risk Customers: ${dashboardData.mediumRiskCustomers}`,
              `Low Risk Customers: ${dashboardData.lowRiskCustomers}`
            ];
            let y = 70;
            lines.forEach(l => { doc.text(l, 40, y); y += 18; });
            y += 10;
            doc.text('Key Customer Features:', 40, y); y += 18;
            dashboardData.features.forEach(f => { doc.text(`- ${f.name}: ${f.value}`, 60, y); y += 16; });
            y += 10;
            doc.text('Monthly Trends:', 40, y); y += 18;
            dashboardData.monthlyTrends.forEach(t => { doc.text(`- ${t.month}: ${t.churnRate}%`, 60, y); y += 16; });
            y += 10;
            doc.text('Top Risk Factors:', 40, y); y += 18;
            dashboardData.topRiskFactors.forEach(r => { doc.text(`- ${r.factor}: ${(r.impact * 100).toFixed(0)}%`, 60, y); y += 16; });
            doc.save('churn_dashboard_report.pdf');
            document.getElementById('exportMenu').classList.add('hidden');
          }}
        >
          PDF Format
        </button>
      </div>
    </div>
  </div>
        <Link href="/analytics" className="btn-secondary btn-animated flex items-center gap-2">
          <Globe className="w-4 h-4" />
          View Detailed Analytics
        </Link>
      </div>
    </div>
  );
}