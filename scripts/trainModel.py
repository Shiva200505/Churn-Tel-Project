import pandas as pd
import numpy as np
import json
import pickle
import os
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score
import warnings
warnings.filterwarnings('ignore')

def load_data():
    """Load the generated customer data"""
    data_path = os.path.join('data', 'telecom_customers.json')
    with open(data_path, 'r') as f:
        data = json.load(f)
    return pd.DataFrame(data)

def preprocess_data(df):
    """Preprocess the data for machine learning"""
    # Create a copy to avoid modifying original data
    df_processed = df.copy()
    
    # Convert categorical variables to numerical
    categorical_columns = [
        'gender', 'partner', 'dependents', 'phoneService', 'multipleLines',
        'internetService', 'onlineSecurity', 'onlineBackup', 'deviceProtection',
        'techSupport', 'streamingTV', 'streamingMovies', 'contract',
        'paperlessBilling', 'paymentMethod'
    ]
    
    label_encoders = {}
    for col in categorical_columns:
        le = LabelEncoder()
        df_processed[col] = le.fit_transform(df_processed[col])
        label_encoders[col] = le
    
    # Convert churn to binary
    le_churn = LabelEncoder()
    df_processed['churn'] = le_churn.fit_transform(df_processed['churn'])
    label_encoders['churn'] = le_churn
    
    return df_processed, label_encoders

def train_model(X_train, y_train):
    """Train the Random Forest model"""
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        random_state=42,
        n_jobs=-1
    )
    model.fit(X_train, y_train)
    return model

def evaluate_model(model, X_test, y_test):
    """Evaluate the model performance"""
    y_pred = model.predict(X_test)
    y_pred_proba = model.predict_proba(X_test)
    
    accuracy = accuracy_score(y_test, y_pred)
    report = classification_report(y_test, y_pred)
    conf_matrix = confusion_matrix(y_test, y_pred)
    
    return {
        'accuracy': accuracy,
        'classification_report': report,
        'confusion_matrix': conf_matrix.tolist(),
        'feature_importance': model.feature_importances_.tolist()
    }

def save_model_and_encoders(model, label_encoders, scaler, feature_names, results):
    """Save the trained model and encoders"""
    model_dir = os.path.join('models')
    if not os.path.exists(model_dir):
        os.makedirs(model_dir)
    
    # Save model
    with open(os.path.join(model_dir, 'churn_model.pkl'), 'wb') as f:
        pickle.dump(model, f)
    
    # Save label encoders
    with open(os.path.join(model_dir, 'label_encoders.pkl'), 'wb') as f:
        pickle.dump(label_encoders, f)
    
    # Save scaler
    with open(os.path.join(model_dir, 'scaler.pkl'), 'wb') as f:
        pickle.dump(scaler, f)
    
    # Save feature names
    with open(os.path.join(model_dir, 'feature_names.json'), 'w') as f:
        json.dump(feature_names, f)
    
    # Save model results
    with open(os.path.join(model_dir, 'model_results.json'), 'w') as f:
        json.dump(results, f, indent=2)
    
    print("Model and encoders saved successfully!")

def main():
    print("Loading and preprocessing data...")
    
    # Load data
    df = load_data()
    print(f"Loaded {len(df)} customer records")
    
    # Preprocess data
    df_processed, label_encoders = preprocess_data(df)
    
    # Prepare features and target
    feature_columns = [
        'gender', 'seniorCitizen', 'partner', 'dependents', 'tenure',
        'phoneService', 'multipleLines', 'internetService', 'onlineSecurity',
        'onlineBackup', 'deviceProtection', 'techSupport', 'streamingTV',
        'streamingMovies', 'contract', 'paperlessBilling', 'paymentMethod',
        'monthlyCharges', 'totalCharges'
    ]
    
    X = df_processed[feature_columns]
    y = df_processed['churn']
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    print("Training Random Forest model...")
    
    # Train model
    model = train_model(X_train_scaled, y_train)
    
    print("Evaluating model...")
    
    # Evaluate model
    results = evaluate_model(model, X_test_scaled, y_test)
    
    # Print results
    print(f"\nModel Accuracy: {results['accuracy']:.4f}")
    print(f"\nClassification Report:")
    print(results['classification_report'])
    
    print(f"\nConfusion Matrix:")
    print(results['confusion_matrix'])
    
    # Feature importance
    feature_importance = dict(zip(feature_columns, results['feature_importance']))
    sorted_features = sorted(feature_importance.items(), key=lambda x: x[1], reverse=True)
    
    print(f"\nTop 10 Most Important Features:")
    for feature, importance in sorted_features[:10]:
        print(f"{feature}: {importance:.4f}")
    
    # Save model and components
    save_model_and_encoders(model, label_encoders, scaler, feature_columns, results)
    
    print("\nModel training completed successfully!")
    
    # Save some sample predictions for testing
    sample_data = df.head(10)
    sample_processed, _ = preprocess_data(sample_data)
    sample_X = sample_processed[feature_columns]
    sample_X_scaled = scaler.transform(sample_X)
    sample_predictions = model.predict_proba(sample_X_scaled)
    
    sample_results = []
    for i, (_, row) in enumerate(sample_data.iterrows()):
        sample_results.append({
            'customerID': row['customerID'],
            'churn_probability': float(sample_predictions[i][1]),
            'predicted_churn': 'Yes' if sample_predictions[i][1] > 0.5 else 'No',
            'actual_churn': row['churn']
        })
    
    with open(os.path.join('data', 'sample_predictions.json'), 'w') as f:
        json.dump(sample_results, f, indent=2)
    
    print("Sample predictions saved for testing!")

if __name__ == "__main__":
    main() 