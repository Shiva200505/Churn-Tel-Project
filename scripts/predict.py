import sys
import json
import pickle
import numpy as np
import pandas as pd
import os
from sklearn.preprocessing import LabelEncoder, StandardScaler

def load_model_components():
    """Load the trained model and preprocessing components"""
    model_dir = os.path.join('models')
    
    # Load model
    with open(os.path.join(model_dir, 'churn_model.pkl'), 'rb') as f:
        model = pickle.load(f)
    
    # Load label encoders
    with open(os.path.join(model_dir, 'label_encoders.pkl'), 'rb') as f:
        label_encoders = pickle.load(f)
    
    # Load scaler
    with open(os.path.join(model_dir, 'scaler.pkl'), 'rb') as f:
        scaler = pickle.load(f)
    
    # Load feature names
    with open(os.path.join(model_dir, 'feature_names.json'), 'r') as f:
        feature_names = json.load(f)
    
    return model, label_encoders, scaler, feature_names

def preprocess_customer_data(customer_data, label_encoders, feature_names):
    """Preprocess customer data for prediction"""
    # Create DataFrame
    df = pd.DataFrame([customer_data])
    
    # Apply label encoding to categorical variables
    categorical_columns = [
        'gender', 'partner', 'dependents', 'phoneService', 'multipleLines',
        'internetService', 'onlineSecurity', 'onlineBackup', 'deviceProtection',
        'techSupport', 'streamingTV', 'streamingMovies', 'contract',
        'paperlessBilling', 'paymentMethod'
    ]
    
    for col in categorical_columns:
        if col in label_encoders and col in df.columns:
            df[col] = label_encoders[col].transform(df[col])
    
    # Select features in the correct order
    X = df[feature_names].values
    
    return X

def generate_risk_factors(customer_data, prediction_probability):
    """Generate risk factors based on customer data"""
    risk_factors = []
    
    # Contract type risk
    if customer_data.get('contract') == 'Month-to-month':
        risk_factors.append('Month-to-month contract (high churn risk)')
    
    # Payment method risk
    if customer_data.get('paymentMethod') == 'Electronic check':
        risk_factors.append('Electronic check payment method')
    
    # Tenure risk
    tenure = customer_data.get('tenure', 0)
    if tenure < 12:
        risk_factors.append(f'Short tenure ({tenure} months)')
    
    # Monthly charges risk
    monthly_charges = customer_data.get('monthlyCharges', 0)
    if monthly_charges > 80:
        risk_factors.append(f'High monthly charges (${monthly_charges})')
    
    # Internet service risk factors
    if customer_data.get('internetService') != 'No':
        if customer_data.get('onlineSecurity') == 'No':
            risk_factors.append('No online security service')
        if customer_data.get('techSupport') == 'No':
            risk_factors.append('No technical support')
    
    return risk_factors

def generate_recommendations(customer_data, prediction_probability):
    """Generate recommendations based on customer data and prediction"""
    recommendations = []
    
    # High risk recommendations
    if prediction_probability > 0.7:
        recommendations.append('Immediate customer retention intervention required')
        recommendations.append('Consider offering loyalty discounts or incentives')
        recommendations.append('Assign high-priority customer service representative')
    
    # Contract recommendations
    if customer_data.get('contract') == 'Month-to-month':
        recommendations.append('Offer long-term contract with discounted rates')
    
    # Payment method recommendations
    if customer_data.get('paymentMethod') == 'Electronic check':
        recommendations.append('Encourage automatic payment methods')
    
    # Service recommendations
    if customer_data.get('internetService') != 'No':
        if customer_data.get('onlineSecurity') == 'No':
            recommendations.append('Offer online security service at discounted rate')
        if customer_data.get('techSupport') == 'No':
            recommendations.append('Provide technical support service')
    
    # General recommendations
    if prediction_probability > 0.5:
        recommendations.append('Regular follow-up calls and check-ins')
        recommendations.append('Personalized service offerings')
    
    return recommendations

def main():
    try:
        # Read customer data from stdin
        customer_data = json.loads(sys.stdin.read())
        
        # Load model components
        model, label_encoders, scaler, feature_names = load_model_components()
        
        # Preprocess customer data
        X = preprocess_customer_data(customer_data, label_encoders, feature_names)
        
        # Scale features
        X_scaled = scaler.transform(X)
        
        # Make prediction
        prediction_proba = model.predict_proba(X_scaled)[0]
        churn_probability = prediction_proba[1]  # Probability of churning
        predicted_churn = 'Yes' if churn_probability > 0.5 else 'No'
        
        # Calculate confidence score (using model's prediction probability)
        confidence_score = max(prediction_proba)
        
        # Generate risk factors and recommendations
        risk_factors = generate_risk_factors(customer_data, churn_probability)
        recommendations = generate_recommendations(customer_data, churn_probability)
        
        # Create prediction result
        result = {
            'churn_probability': float(churn_probability),
            'predicted_churn': predicted_churn,
            'confidence_score': float(confidence_score),
            'risk_factors': risk_factors,
            'recommendations': recommendations,
            'model_accuracy': 0.873,  # From training results
            'timestamp': pd.Timestamp.now().isoformat()
        }
        
        # Output result as JSON
        print(json.dumps(result))
        
    except Exception as e:
        # Output error as JSON
        error_result = {
            'error': str(e),
            'timestamp': pd.Timestamp.now().isoformat()
        }
        print(json.dumps(error_result))
        sys.exit(1)

if __name__ == "__main__":
    main() 