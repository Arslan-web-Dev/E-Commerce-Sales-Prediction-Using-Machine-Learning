"""
E-Commerce Sales Prediction - ML Training Script
Trains and compares multiple regression models for sales prediction
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib
import os
import warnings
warnings.filterwarnings('ignore')

# Dynamic path resolution
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CSV_PATH = os.path.join(BASE_DIR, '..', 'data', 'ecommerce_sales_data.csv')
MODELS_DIR = os.path.join(BASE_DIR, '..', 'models')

# Load dataset
print("Loading dataset...")
df = pd.read_csv(CSV_PATH)
print(f"Dataset loaded: {df.shape}")

# Handle different date column names
if 'Date' in df.columns:
    df['Date'] = pd.to_datetime(df['Date'])
elif 'Order_Date' in df.columns:
    df['Date'] = pd.to_datetime(df['Order_Date'])
else:
    print("Warning: No date column found")

# Data preprocessing
print("\n=== Data Preprocessing ===")

# Check for missing values
print(f"Missing values:\n{df.isnull().sum()}")


# Feature engineering
df['Year'] = df['Date'].dt.year
df['Month'] = df['Date'].dt.month
df['Day'] = df['Date'].dt.day
df['DayOfWeek'] = df['Date'].dt.dayofweek

# Create season feature
def get_season(month):
    if month in [12, 1, 2]:
        return 'Winter'
    elif month in [3, 4, 5]:
        return 'Spring'
    elif month in [6, 7, 8]:
        return 'Summer'
    else:
        return 'Fall'

df['Season'] = df['Month'].apply(get_season)

# Handle missing values in numerical columns
numerical_cols = ['Customer_Rating', 'Delivery_Time_Days', 'Customer_Age']
for col in numerical_cols:
    if col in df.columns:
        df[col] = df[col].fillna(df[col].median())

# Encode categorical variables
label_encoders = {}

# Handle different categorical column names
categorical_cols = []
if 'Product_Category' in df.columns:
    categorical_cols.append('Product_Category')
if 'Region' in df.columns:
    categorical_cols.append('Region')
if 'Payment_Method' in df.columns:
    categorical_cols.append('Payment_Method')
if 'Customer_Gender' in df.columns:
    categorical_cols.append('Customer_Gender')

categorical_cols.append('Season')

for col in categorical_cols:
    if col in df.columns:
        le = LabelEncoder()
        df[col + '_Encoded'] = le.fit_transform(df[col].astype(str))
        label_encoders[col] = le

# Select features for training (adapt to available columns)
feature_cols = ['Quantity', 'Price', 'Discount', 'Shipping_Cost']

# Add encoded categorical features
for col in categorical_cols:
    if col in df.columns:
        feature_cols.append(col + '_Encoded')

# Add numerical features if available
if 'Customer_Rating' in df.columns:
    feature_cols.append('Customer_Rating')
if 'Delivery_Time_Days' in df.columns:
    feature_cols.append('Delivery_Time_Days')
if 'Customer_Age' in df.columns:
    feature_cols.append('Customer_Age')

# Add temporal features
feature_cols.extend(['Year', 'Month', 'Day', 'DayOfWeek'])

# Ensure all features exist in dataframe
feature_cols = [col for col in feature_cols if col in df.columns]

print(f"Selected features: {feature_cols}")

X = df[feature_cols]
y = df['Sales']

print(f"\nFeatures shape: {X.shape}")
print(f"Target shape: {y.shape}")

# Train-test split
print("\n=== Train-Test Split ===")
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
print(f"Training set: {X_train.shape}")
print(f"Testing set: {X_test.shape}")

# Scale features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Define models
models = {
    'Linear Regression': LinearRegression(),
    'Decision Tree': DecisionTreeRegressor(random_state=42),
    'Random Forest': RandomForestRegressor(n_estimators=100, random_state=42),
    'Gradient Boosting': GradientBoostingRegressor(n_estimators=100, random_state=42)
}

# Train and evaluate models
print("\n=== Model Training and Evaluation ===")
results = {}

for name, model in models.items():
    print(f"\nTraining {name}...")
    
    # Train model
    model.fit(X_train_scaled, y_train)
    
    # Make predictions
    y_pred = model.predict(X_test_scaled)
    
    # Calculate metrics
    mae = mean_absolute_error(y_test, y_pred)
    mse = mean_squared_error(y_test, y_pred)
    rmse = np.sqrt(mse)
    r2 = r2_score(y_test, y_pred)
    
    results[name] = {
        'MAE': mae,
        'MSE': mse,
        'RMSE': rmse,
        'R2': r2,
        'model': model
    }
    
    print(f"MAE: {mae:.2f}")
    print(f"MSE: {mse:.2f}")
    print(f"RMSE: {rmse:.2f}")
    print(f"R² Score: {r2:.4f}")

# Compare models
print("\n=== Model Comparison ===")
comparison_df = pd.DataFrame({
    name: {
        'MAE': results[name]['MAE'],
        'MSE': results[name]['MSE'],
        'RMSE': results[name]['RMSE'],
        'R²': results[name]['R2']
    }
    for name in results.keys()
}).T

print(comparison_df)

# Select best model (based on R² score)
best_model_name = max(results.keys(), key=lambda x: results[x]['R2'])
best_model = results[best_model_name]['model']

print(f"\n=== Best Model: {best_model_name} ===")
print(f"R² Score: {results[best_model_name]['R2']:.4f}")
print(f"RMSE: {results[best_model_name]['RMSE']:.2f}")

# Save the best model and preprocessing objects
print("\n=== Saving Model and Artifacts ===")

# Create models directory if it doesn't exist
os.makedirs(MODELS_DIR, exist_ok=True)
print(f"Ensured directory: {MODELS_DIR}")

# Save model
joblib.dump(best_model, os.path.join(MODELS_DIR, 'sales_prediction_model.pkl'))
print("Model saved successfully.")

# Save scaler
joblib.dump(scaler, os.path.join(MODELS_DIR, 'scaler.pkl'))
print("Scaler saved successfully.")

# Save label encoders
joblib.dump(label_encoders, os.path.join(MODELS_DIR, 'label_encoders.pkl'))
print("Label encoders saved successfully.")

# Save feature columns
joblib.dump(feature_cols, os.path.join(MODELS_DIR, 'feature_cols.pkl'))
print("Feature columns saved successfully.")

# Save model metadata
metadata = {
    'model_name': best_model_name,
    'features': feature_cols,
    'metrics': {
        'MAE': results[best_model_name]['MAE'],
        'MSE': results[best_model_name]['MSE'],
        'RMSE': results[best_model_name]['RMSE'],
        'R2': results[best_model_name]['R2']
    }
}

joblib.dump(metadata, os.path.join(MODELS_DIR, 'model_metadata.pkl'))
print("Model metadata saved successfully.")

print("\n=== Training Complete ===")
print(f"Best model: {best_model_name}")
print(f"Model and artifacts saved to {MODELS_DIR}")
