'use client';

import { useState } from 'react';
import { User, Phone, Wifi, CreditCard, FileText, Sparkles, Zap, Shield, Globe } from 'lucide-react';

export default function ChurnPredictionForm({ onSubmit, onReset, disabled }) {
  const [formData, setFormData] = useState({
    gender: 'Male',
    seniorCitizen: 0,
    partner: 'Yes',
    dependents: 'No',
    tenure: 12, // Typically ranges from 1-72 months
    phoneService: 'Yes',
    multipleLines: 'Yes',
    internetService: 'DSL',
    onlineSecurity: 'No',
    onlineBackup: 'No',
    deviceProtection: 'No',
    techSupport: 'No',
    streamingTV: 'No',
    streamingMovies: 'No',
    contract: 'Month-to-month',
    paperlessBilling: 'Yes',
    paymentMethod: 'Electronic check',
    monthlyCharges: 65.0,
    totalCharges: 780.0
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleReset = () => {
    setFormData({
      gender: 'Male',
      seniorCitizen: 0,
      partner: 'Yes',
      dependents: 'No',
      tenure: 12,
      phoneService: 'Yes',
      multipleLines: 'Yes',
      internetService: 'DSL',
      onlineSecurity: 'No',
      onlineBackup: 'No',
      deviceProtection: 'No',
      techSupport: 'No',
      streamingTV: 'No',
      streamingMovies: 'No',
      contract: 'Month-to-month',
      paperlessBilling: 'Yes',
      paymentMethod: 'Electronic check',
      monthlyCharges: 65.0,
      totalCharges: 780.0
    });
    onReset();
  };



  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8 p-6">
      <div className="grid gap-8">
        {/* Personal Information */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-medium">
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
            <p className="text-sm text-gray-500">Basic customer demographics</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary-500" />
              Gender
            </label>
            <select
              value={formData.gender}
              onChange={(e) => handleInputChange('gender', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary-500" />
              Senior Citizen
            </label>
            <select
              value={formData.seniorCitizen}
              onChange={(e) => handleInputChange('seniorCitizen', parseInt(e.target.value))}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value={0}>No</option>
              <option value={1}>Yes</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <User className="w-4 h-4 text-primary-500" />
              Partner
            </label>
            <select
              value={formData.partner}
              onChange={(e) => handleInputChange('partner', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <User className="w-4 h-4 text-primary-500" />
              Dependents
            </label>
            <select
              value={formData.dependents}
              onChange={(e) => handleInputChange('dependents', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
        </div>
      </div>

      {/* Service Information */}
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-success rounded-xl flex items-center justify-center shadow-medium">
            <Phone className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Service Information</h3>
            <p className="text-sm text-gray-500">Phone and service details</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <Zap className="w-4 h-4 text-success-500" />
              Tenure (months)
            </label>
            <input
              type="number"
              value={formData.tenure}
              onChange={(e) => handleInputChange('tenure', parseInt(e.target.value))}
              className="input-field hover-scale"
              min="1"
              max="36"
              disabled={disabled}
            />
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <Phone className="w-4 h-4 text-success-500" />
              Phone Service
            </label>
            <select
              value={formData.phoneService}
              onChange={(e) => handleInputChange('phoneService', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <Phone className="w-4 h-4 text-success-500" />
              Multiple Lines
            </label>
            <select
              value={formData.multipleLines}
              onChange={(e) => handleInputChange('multipleLines', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="No phone service">No phone service</option>
            </select>
          </div>
        </div>
      </div>

      {/* Internet Services */}
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-warning rounded-xl flex items-center justify-center shadow-medium">
            <Wifi className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Internet Services</h3>
            <p className="text-sm text-gray-500">Internet and streaming services</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <Globe className="w-4 h-4 text-warning-500" />
              Internet Service
            </label>
            <select
              value={formData.internetService}
              onChange={(e) => handleInputChange('internetService', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="DSL">DSL</option>
              <option value="Fiber optic">Fiber optic</option>
              <option value="No">No</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <Shield className="w-4 h-4 text-warning-500" />
              Online Security
            </label>
            <select
              value={formData.onlineSecurity}
              onChange={(e) => handleInputChange('onlineSecurity', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="No internet service">No internet service</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <FileText className="w-4 h-4 text-warning-500" />
              Online Backup
            </label>
            <select
              value={formData.onlineBackup}
              onChange={(e) => handleInputChange('onlineBackup', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="No internet service">No internet service</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <Shield className="w-4 h-4 text-warning-500" />
              Device Protection
            </label>
            <select
              value={formData.deviceProtection}
              onChange={(e) => handleInputChange('deviceProtection', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="No internet service">No internet service</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <Phone className="w-4 h-4 text-warning-500" />
              Tech Support
            </label>
            <select
              value={formData.techSupport}
              onChange={(e) => handleInputChange('techSupport', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="No internet service">No internet service</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <Globe className="w-4 h-4 text-warning-500" />
              Streaming TV
            </label>
            <select
              value={formData.streamingTV}
              onChange={(e) => handleInputChange('streamingTV', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="No internet service">No internet service</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <Globe className="w-4 h-4 text-warning-500" />
              Streaming Movies
            </label>
            <select
              value={formData.streamingMovies}
              onChange={(e) => handleInputChange('streamingMovies', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
              <option value="No internet service">No internet service</option>
            </select>
          </div>
        </div>
        </div>

        {/* Billing Information */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-danger rounded-xl flex items-center justify-center shadow-medium">
            <CreditCard className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Billing Information</h3>
            <p className="text-sm text-gray-500">Payment and contract details</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <FileText className="w-4 h-4 text-danger-500" />
              Contract Type
            </label>
            <select
              value={formData.contract}
              onChange={(e) => handleInputChange('contract', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Month-to-month">Month-to-month</option>
              <option value="One year">One year</option>
              <option value="Two year">Two year</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <FileText className="w-4 h-4 text-danger-500" />
              Paperless Billing
            </label>
            <select
              value={formData.paperlessBilling}
              onChange={(e) => handleInputChange('paperlessBilling', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-danger-500" />
              Payment Method
            </label>
            <select
              value={formData.paymentMethod}
              onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
              className="input-field hover-scale"
              disabled={disabled}
              suppressHydrationWarning={true}
            >
              <option value="Electronic check">Electronic check</option>
              <option value="Mailed check">Mailed check</option>
              <option value="Bank transfer (automatic)">Bank transfer (automatic)</option>
              <option value="Credit card (automatic)">Credit card (automatic)</option>
            </select>
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-danger-500" />
              Monthly Charges
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.monthlyCharges}
              onChange={(e) => handleInputChange('monthlyCharges', parseFloat(e.target.value))}
              className="input-field hover-scale"
              min="18.25"
              max="118.75"
              disabled={disabled}
            />
          </div>
          
          <div className="form-field">
            <label className="form-label flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-danger-500" />
              Total Charges
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.totalCharges}
              onChange={(e) => handleInputChange('totalCharges', parseFloat(e.target.value))}
              className="input-field hover-scale"
              min="0"
              max="5000"
              disabled={disabled}
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-200">
        <button
          type="submit"
          disabled={disabled}
          className="btn-primary btn-animated flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {disabled ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Analyzing...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              Predict Churn
            </>
          )}
        </button>
        <button
          type="button"
          onClick={handleReset}
          disabled={disabled}
          className="btn-secondary btn-animated flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FileText className="w-4 h-4" />
          Reset Form
        </button>
      </div>
    </form>
  );
}