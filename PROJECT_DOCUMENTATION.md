# E-Commerce Sales Prediction Project - Complete Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Project Structure](#project-structure)
3. [Backend Documentation](#backend-documentation)
4. [Frontend Documentation](#frontend-documentation)
5. [Machine Learning Documentation](#machine-learning-documentation)
6. [Configuration Files](#configuration-files)
7. [Deployment Guide](#deployment-guide)
8. [Common Issues and Solutions](#common-issues-and-solutions)

---

## Project Overview

This is a full-stack Machine Learning application for predicting e-commerce sales. It combines:
- **Frontend**: React JS with modern UI
- **Backend**: Flask REST API
- **Machine Learning**: Gradient Boosting Regressor (99.57% accuracy)
- **Database**: MongoDB Atlas for cloud storage

### Why This Project?
- Demonstrates complete ML pipeline from data to deployment
- Shows full-stack development skills
- Production-ready with professional error handling
- Suitable for university lab finals and vivas

---

## Project Structure

```
E-COMMERCE SALES PREDICTION/
├── backend/                 # Flask Backend API
│   ├── app.py             # Main Flask application
│   ├── requirements.txt   # Python dependencies
│   ├── .env               # Environment variables
│   ├── .env.example       # Environment template
│   ├── replit.nix         # Replit deployment config
│   └── .replit            # Replit run command
├── frontend/              # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── App.jsx        # Main App component
│   │   └── index.css      # Global styles
│   ├── package.json       # Node dependencies
│   ├── tailwind.config.js # Tailwind configuration
│   ├── .env               # Environment variables
│   ├── vercel.json        # Vercel deployment config
│   └── .vercelignore      # Vercel ignore file
├── ml/                    # Machine Learning
│   ├── generate_dataset.py # Dataset generator
│   └── train_model.py      # ML training script
├── models/                # Trained ML models
│   ├── sales_prediction_model.pkl
│   ├── scaler.pkl
│   ├── label_encoders.pkl
│   ├── feature_cols.pkl
│   └── model_metadata.pkl
├── data/                  # Datasets
│   └── ecommerce_sales_data.csv
└── docs/                  # Documentation
```

---

## Backend Documentation

### File: `backend/app.py`

**Purpose**: Main Flask application that provides REST API endpoints for sales prediction and analytics.

**Line-by-Line Explanation**:

```python
"""
E-Commerce Sales Prediction - Flask Backend API
REST API for sales prediction and analytics
"""
```
- **Lines 1-4**: Docstring explaining the purpose of this file.

```python
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd
from datetime import datetime
import os
from pymongo import MongoClient
from dotenv import load_dotenv
```
- **Lines 6-14**: Import statements
  - `Flask`: Web framework for creating the API
  - `request`: To handle incoming HTTP requests
  - `jsonify`: To convert Python objects to JSON responses
  - `CORS`: To handle Cross-Origin Resource Sharing (allows frontend to communicate with backend)
  - `joblib`: To load/save ML models
  - `numpy`, `pandas`: Data manipulation libraries
  - `datetime`: For timestamp handling
  - `os`: For file path operations
  - `MongoClient`: To connect to MongoDB database
  - `load_dotenv`: To load environment variables from .env file

```python
load_dotenv()
```
- **Line 17**: Loads environment variables from .env file into the system environment.

```python
app = Flask(__name__)
CORS(app)
```
- **Lines 19-20**: 
  - Creates Flask application instance
  - Enables CORS to allow frontend (running on different port) to access this API

```python
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/')
DB_NAME = 'ecommerce_sales'
```
- **Lines 23-24**: 
  - Gets MongoDB connection string from environment variable, defaults to localhost
  - Sets database name to 'ecommerce_sales'

```python
try:
    client = MongoClient(MONGO_URI)
    db = client[DB_NAME]
    print("Connected to MongoDB successfully")
except Exception as e:
    print(f"MongoDB connection error: {e}")
    client = None
    db = None
```
- **Lines 27-34**: 
  - Attempts to connect to MongoDB
  - If connection fails, prints error and sets client/db to None
  - This allows the app to run even without MongoDB (with limited functionality)

```python
import os
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, '..', 'models', 'sales_prediction_model.pkl')
SCALER_PATH = os.path.join(BASE_DIR, '..', 'models', 'scaler.pkl')
LABEL_ENCODERS_PATH = os.path.join(BASE_DIR, '..', 'models', 'label_encoders.pkl')
FEATURE_COLS_PATH = os.path.join(BASE_DIR, '..', 'models', 'feature_cols.pkl')
```
- **Lines 37-42**: 
  - Gets the absolute path of the current directory
  - Constructs absolute paths to ML model files
  - Uses absolute paths to avoid path-related errors when running from different directories

```python
try:
    model = joblib.load(MODEL_PATH)
    scaler = joblib.load(SCALER_PATH)
    label_encoders = joblib.load(LABEL_ENCODERS_PATH)
    feature_cols = joblib.load(FEATURE_COLS_PATH)
    print("ML model and artifacts loaded successfully")
except Exception as e:
    print(f"Error loading ML model: {e}")
    model = None
    scaler = None
    label_encoders = None
    feature_cols = None
```
- **Lines 44-53**: 
  - Loads the trained ML model and preprocessing objects
  - If loading fails, sets all to None (graceful degradation)
  - This allows the API to run even if model files are missing

```python
def get_season(month):
    """Get season from month"""
    if month in [12, 1, 2]:
        return 'Winter'
    elif month in [3, 4, 5]:
        return 'Spring'
    elif month in [6, 7, 8]:
        return 'Summer'
    else:
        return 'Fall'
```
- **Lines 55-64**: Helper function to convert month number to season name. Used in feature engineering for ML predictions.

```python
def preprocess_input(data):
    """Preprocess input data for prediction"""
    try:
        # Extract features
        quantity = data.get('quantity', 1)
        price = data.get('price', 100)
        discount = data.get('discount', 0)
        shipping_cost = data.get('shipping_cost', 10)
        product_category = data.get('product_category', 'Electronics')
        region = data.get('region', 'North')
        month = data.get('month', datetime.now().month)
```
- **Lines 66-76**: 
  - Extracts input features from request data
  - Uses `.get()` with default values to handle missing fields
  - This makes the API more robust

```python
        # Get current date for additional features
        current_date = datetime.now()
        year = current_date.year
        day = current_date.day
        day_of_week = current_date.weekday()
        
        # Get season
        season = get_season(month)
```
- **Lines 78-85**: 
  - Extracts date-based features
  - These temporal features help the ML model make better predictions

```python
        # Encode categorical variables
        category_encoded = label_encoders['Product_Category'].transform([product_category])[0]
        region_encoded = label_encoders['Region'].transform([region])[0]
        season_encoded = label_encoders['Season'].transform([season])[0]
```
- **Lines 87-90**: 
  - Converts categorical data (text) to numerical values
  - Uses the same label encoders that were used during training
  - Critical for consistent predictions

```python
        # Create feature array
        features = np.array([[
            quantity, price, discount, shipping_cost,
            category_encoded, region_encoded,
            year, month, day, day_of_week, season_encoded
        ]])
        
        # Scale features
        features_scaled = scaler.transform(features)
        
        return features_scaled
    except Exception as e:
        print(f"Preprocessing error: {e}")
        return None
```
- **Lines 92-105**: 
  - Creates feature array in the same order as training data
  - Scales features using the same scaler from training
  - Returns None if preprocessing fails (error handling)

```python
@app.route('/', methods=['GET'])
def home():
    """API home endpoint"""
    return jsonify({
        'message': 'E-Commerce Sales Prediction API',
        'version': '1.0.0',
        'endpoints': {
            'POST /predict': 'Predict sales for given product data',
            'GET /sales': 'Get sales data from database',
            'GET /analytics': 'Get analytics data',
            'POST /add-data': 'Add new sales data',
            'GET /top-products': 'Get top performing products',
            'GET /model-info': 'Get model information'
        }
    })
```
- **Lines 107-121**: 
  - Root endpoint that provides API documentation
  - Useful for developers to understand available endpoints

```python
@app.route('/predict', methods=['POST'])
def predict():
    """Predict sales for given product data"""
    try:
        if model is None:
            return jsonify({'error': 'ML model not loaded'}), 500
        
        data = request.get_json()
```
- **Lines 123-130**: 
  - Main prediction endpoint
  - Checks if model is loaded before proceeding
  - Gets JSON data from request body

```python
        # Validate required fields
        required_fields = ['product_category', 'quantity', 'price']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
```
- **Lines 132-136**: 
  - Validates that required fields are present
  - Returns 400 error if any required field is missing
  - This prevents errors from incomplete data

```python
        # Preprocess input
        features_scaled = preprocess_input(data)
        
        if features_scaled is None:
            return jsonify({'error': 'Error preprocessing input data'}), 400
        
        # Make prediction
        predicted_sales = model.predict(features_scaled)[0]
```
- **Lines 138-145**: 
  - Preprocesses the input data
  - Makes prediction using the loaded ML model
  - Returns error if preprocessing fails

```python
        # Calculate predicted profit (assuming 15-25% margin)
        profit_margin = 0.20
        predicted_profit = predicted_sales * profit_margin
```
- **Lines 147-149**: 
  - Calculates estimated profit (20% of sales)
  - This is a business metric derived from the prediction

```python
        # Prepare response
        response = {
            'success': True,
            'prediction': {
                'predicted_sales': round(float(predicted_sales), 2),
                'predicted_profit': round(float(predicted_profit), 2),
                'input_data': data
            }
        }
```
- **Lines 151-159**: 
  - Prepares the response with prediction results
  - Rounds values to 2 decimal places for readability
  - Includes input data for reference

```python
        # Store prediction in MongoDB if available
        if db is not None:
            try:
                prediction_record = {
                    'product_category': data.get('product_category'),
                    'quantity': data.get('quantity'),
                    'price': data.get('price'),
                    'discount': data.get('discount', 0),
                    'region': data.get('region', 'Unknown'),
                    'month': data.get('month', datetime.now().month),
                    'shipping_cost': data.get('shipping_cost', 0),
                    'predicted_sales': round(float(predicted_sales), 2),
                    'predicted_profit': round(float(predicted_profit), 2),
                    'timestamp': datetime.now()
                }
                db.predictions.insert_one(prediction_record)
            except Exception as e:
                print(f"Error storing prediction: {e}")
```
- **Lines 161-178**: 
  - Stores prediction in MongoDB for analytics
  - Only runs if database connection is available
  - Errors are caught and printed but don't break the response

```python
        return jsonify(response), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
```
- **Lines 180-183**: 
  - Returns successful response
  - Catches any unexpected errors and returns 500 status

**Other Endpoints**:
- `/sales`: Retrieves sales data from MongoDB
- `/analytics`: Provides analytics data (total sales, profit, category breakdown)
- `/add-data`: Allows adding new sales data to database
- `/top-products`: Returns top performing product categories
- `/model-info`: Returns information about the ML model

---

### File: `backend/requirements.txt`

**Purpose**: Lists all Python dependencies needed for the backend.

**Line-by-Line Explanation**:

```
Flask==3.0.0
```
- Web framework for creating the REST API

```
Flask-CORS==4.0.0
```
- Enables Cross-Origin Resource Sharing (allows frontend to access backend)

```
pandas==2.1.3
```
- Data manipulation library for handling datasets

```
numpy==1.26.2
```
- Numerical computing library for mathematical operations

```
scikit-learn==1.3.2
```
- Machine learning library for model training and predictions

```
joblib==1.3.2
```
- For saving and loading ML models

```
pymongo==4.6.0
```
- MongoDB driver for Python database operations

```
python-dotenv==1.0.0
```
- For loading environment variables from .env file

---

### File: `backend/.env`

**Purpose**: Stores sensitive configuration data like database credentials.

**Line-by-Line Explanation**:

```
# MongoDB Atlas Connection String
MONGO_URI=mongodb+srv://arslan:arslan030@cluster0.i8vjgml.mongodb.net/ecommerce_sales?retryWrites=true&w=majority
```
- MongoDB Atlas connection string with username, password, and cluster URL
- `retryWrites=true`: Enables automatic retry on write failures
- `w=majority`: Ensures data is written to majority of replicas before acknowledgment

```
DB_NAME=ecommerce_sales
```
- Name of the database to use

```
FLASK_ENV=development
```
- Sets Flask to development mode (enables debug features)

```
FLASK_DEBUG=True
```
- Enables debug mode (auto-reload on code changes, detailed error messages)

---

## Frontend Documentation

### File: `frontend/src/App.jsx`

**Purpose**: Main React application component that sets up routing.

**Line-by-Line Explanation**:

```javascript
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Prediction from './pages/Prediction';
import Analytics from './pages/Analytics';
import About from './pages/About';
```
- **Lines 1-8**: Import statements
  - React library
  - React Router for navigation between pages
  - Layout component (sidebar wrapper)
  - All page components

```javascript
function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/prediction" element={<Prediction />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </Router>
  );
}
```
- **Lines 10-23**: 
  - Sets up React Router with BrowserRouter
  - Wraps all routes in Layout component (provides sidebar)
  - Defines route paths and their corresponding components
  - This enables single-page application navigation

```javascript
export default App;
```
- **Line 26**: Exports the App component for use in index.js

---

### File: `frontend/src/services/api.js`

**Purpose**: Centralized API service for making HTTP requests to the backend.

**Line-by-Line Explanation**:

```javascript
import axios from 'axios';
```
- **Line 1**: Imports axios library for making HTTP requests

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
```
- **Line 4**: 
  - Gets API URL from environment variable
  - Defaults to localhost:5000 if not set
  - This allows easy switching between development and production

```javascript
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
```
- **Lines 6-11**: 
  - Creates axios instance with base URL
  - Sets default headers for JSON content
  - This avoids repeating the base URL in every request

```javascript
export const predictSales = async (data) => {
  try {
    const response = await api.post('/predict', data);
    return response.data;
  } catch (error) {
    console.error('Prediction error:', error);
    throw error;
  }
};
```
- **Lines 14-22**: 
  - Function to make prediction request
  - Sends POST request to /predict endpoint
  - Returns response data or throws error
  - Used by Prediction page

```javascript
export const getAnalytics = async () => {
  try {
    const response = await api.get('/analytics');
    return response.data;
  } catch (error) {
    console.error('Analytics error:', error);
    throw error;
  }
};
```
- **Lines 34-42**: 
  - Function to get analytics data
  - Sends GET request to /analytics endpoint
  - Used by Dashboard and Analytics pages

**Other Functions**:
- `getSalesData`: Retrieves sales data from database
- `addSalesData`: Adds new sales data
- `getTopProducts`: Gets top performing products
- `getModelInfo`: Gets model information

---

### File: `frontend/src/pages/Dashboard.jsx`

**Purpose**: Main dashboard page showing KPIs and charts.

**Line-by-Line Explanation**:

```javascript
import React, { useState, useEffect } from 'react';
import { getAnalytics, getTopProducts } from '../services/api';
```
- **Lines 1-2**: 
  - React hooks for state management and side effects
  - API service functions

```javascript
const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
```
- **Lines 26-30**: 
  - State variables for analytics data, products, loading status, and errors
  - `useState` hook manages component state

```javascript
  useEffect(() => {
    fetchData();
  }, []);
```
- **Lines 32-34**: 
  - `useEffect` hook runs when component mounts
  - Calls fetchData function to load data
  - Empty dependency array means it only runs once

```javascript
  const fetchData = async () => {
    try {
      const [analyticsData, productsData] = await Promise.all([
        getAnalytics(),
        getTopProducts()
      ]);
      setAnalytics(analyticsData.data);
      setTopProducts(productsData.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError('Failed to load dashboard data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };
```
- **Lines 36-51**: 
  - Fetches data from both analytics and top products endpoints
  - Uses `Promise.all` to make requests in parallel (faster)
  - Sets state with fetched data
  - Handles errors and sets loading to false

```javascript
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }
```
- **Lines 53-58**: 
  - Shows loading spinner while data is being fetched
  - Provides visual feedback to user

```javascript
  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button 
            onClick={fetchData}
            className="btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }
```
- **Lines 60-75**: 
  - Shows error message if data fetch fails
  - Provides retry button to attempt fetch again
  - Good user experience

```javascript
  const kpiCards = [
    {
      title: 'Total Sales',
      value: `$${analytics?.total_sales?.toLocaleString() || '0'}`,
      icon: DollarSign,
      color: 'from-primary to-secondary',
      change: '+12.5%'
    },
    // ... more KPI cards
  ];
```
- **Lines 77-103**: 
  - Defines KPI (Key Performance Indicator) cards
  - Each card shows a metric with icon, value, and change percentage
  - Uses optional chaining (`?.`) to safely access nested properties

```javascript
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">Overview of your e-commerce performance</p>
      </div>
```
- **Lines 105-110**: 
  - Main dashboard layout with title and description
  - Uses Tailwind CSS classes for styling

```javascript
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className="kpi-card">
              {/* KPI card content */}
            </div>
          );
        })}
      </div>
```
- **Lines 112-129**: 
  - Renders KPI cards in responsive grid
  - Maps over kpiCards array to render each card
  - Grid adjusts from 1 to 4 columns based on screen size

```javascript
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends Chart */}
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrends}>
              {/* Chart components */}
            </LineChart>
          </ResponsiveContainer>
        </div>
```
- **Lines 131-158**: 
  - Renders charts using Recharts library
  - ResponsiveContainer makes charts responsive to screen size
  - LineChart shows monthly sales trends

**Other Charts**:
- Category Sales: Bar chart showing sales by product category
- Region Sales: Pie chart showing sales by region
- Top Products: List of top performing categories

---

### File: `frontend/src/pages/Prediction.jsx`

**Purpose**: Prediction page where users input product details and get sales predictions.

**Line-by-Line Explanation**:

```javascript
const Prediction = () => {
  const [formData, setFormData] = useState({
    product_category: 'Electronics',
    quantity: 1,
    price: 100,
    discount: 0,
    region: 'North',
    month: new Date().getMonth() + 1,
    shipping_cost: 10
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
```
- **Lines 11-25**: 
  - State for form data with default values
  - State for prediction result, loading status, and errors

```javascript
  const categories = [
    'Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books',
    'Beauty', 'Toys', 'Automotive', 'Food', 'Furniture'
  ];

  const regions = ['North', 'South', 'East', 'West', 'Central'];

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
```
- **Lines 26-36**: 
  - Arrays of options for dropdown selects
  - Used in form to populate select elements

```javascript
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' || name === 'price' || name === 'discount' || name === 'month' || name === 'shipping_cost'
        ? parseFloat(value) || 0
        : value
    }));
  };
```
- **Lines 38-46**: 
  - Handles form input changes
  - Converts numeric fields to floats
  - Updates form data state

```javascript
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setPrediction(null);

    try {
      const response = await predictSales(formData);
      if (response.success) {
        setPrediction(response.prediction);
      } else {
        setError('Prediction failed. Please try again.');
      }
    } catch (err) {
      setError('Error connecting to the server. Please make sure the backend is running.');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };
```
- **Lines 48-67**: 
  - Handles form submission
  - Calls predictSales API function
  - Sets prediction result or error
  - Always sets loading to false in finally block

```javascript
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Sales Prediction</h1>
        <p className="text-gray-400">Enter product details to predict sales and profit</p>
      </div>
```
- **Lines 69-74**: 
  - Page title and description

```javascript
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="glass-card">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Calculator size={24} className="text-primary" />
            Product Details
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">Product Category</label>
              <select
                name="product_category"
                value={formData.product_category}
                onChange={handleChange}
                className="input-field"
                required
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
```
- **Lines 76-98**: 
  - Form with product category dropdown
  - Maps over categories array to create options
  - Uses controlled component pattern (value and onChange)

```javascript
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="1"
                  max="10"
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Price ($)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  className="input-field"
                  required
                />
              </div>
            </div>
```
- **Lines 100-128**: 
  - Quantity and price inputs in a 2-column grid
  - Number inputs with validation (min, max, step)
  - Required fields prevent form submission without values

```javascript
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Predicting...
                </>
              ) : (
                <>
                  <TrendingUp size={20} />
                  Predict Sales
                </>
              )}
            </button>
```
- **Lines 191-207**: 
  - Submit button with loading state
  - Shows spinner while predicting
  - Disabled while loading to prevent double submission

```javascript
            {error && (
              <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300 text-sm">
                {error}
              </div>
            )}
```
- **Lines 209-213**: 
  - Error message display
  - Only shows if error state has a value
  - Styled with red colors for visibility

```javascript
        {/* Results */}
        <div className="space-y-6">
          {prediction ? (
            <>
              <div className="glass-card">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <CheckCircle size={24} className="text-green-400" />
                  Prediction Results
                </h2>

                <div className="space-y-6">
                  <div className="p-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl border border-primary/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300">Predicted Sales</span>
                      <DollarSign size={20} className="text-primary" />
                    </div>
                    <p className="text-4xl font-bold text-primary">
                      ${prediction.predicted_sales.toLocaleString()}
                    </p>
                  </div>
```
- **Lines 218-236**: 
  - Displays prediction results when available
  - Shows predicted sales in a styled card
  - Uses gradient background and border for visual appeal

```javascript
                  <div className="p-6 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-xl border border-secondary/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300">Predicted Profit</span>
                      <TrendingUp size={20} className="text-secondary" />
                    </div>
                    <p className="text-4xl font-bold text-secondary">
                      ${prediction.predicted_profit.toLocaleString()}
                    </p>
                  </div>
```
- **Lines 238-246**: 
  - Shows predicted profit
  - Similar styling to sales card but with different colors

```javascript
                  <div className="p-4 bg-white/5 rounded-xl">
                    <h3 className="text-sm font-medium text-gray-400 mb-3">Input Summary</h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-500">Category:</span>
                        <span className="ml-2 text-white">{prediction.input_data.product_category}</span>
                      </div>
                      {/* More input summary items */}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="glass-card flex items-center justify-center h-96">
              <div className="text-center">
                <Calculator size={64} className="mx-auto mb-4 text-gray-600" />
                <p className="text-gray-400">
                  Fill in the product details and click "Predict Sales" to see results
                </p>
              </div>
            </div>
          )}
        </div>
```
- **Lines 248-282**: 
  - Shows input summary (what data was used for prediction)
  - Shows empty state when no prediction has been made yet
  - Provides clear instructions to user

---

### File: `frontend/src/components/Layout.jsx`

**Purpose**: Layout component that wraps all pages with sidebar.

**Line-by-Line Explanation**:

```javascript
import React, { useState } from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-darker">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      <main className="lg:ml-64 p-6 lg:p-8 pt-20 lg:pt-8">
        {children}
      </main>
    </div>
  );
};
```
- **Lines 1-18**: 
  - Manages sidebar open/close state
  - Renders Sidebar component
  - Main content area with left margin on large screens (for sidebar)
  - `children` prop renders the page component inside the layout

---

### File: `frontend/src/components/Sidebar.jsx`

**Purpose**: Navigation sidebar with menu items.

**Line-by-Line Explanation**:

```javascript
const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/prediction', icon: TrendingUp, label: 'Prediction' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/about', icon: Info, label: 'About' },
  ];
```
- **Lines 13-22**: 
  - Gets current location using React Router hook
  - Defines menu items with paths, icons, and labels

```javascript
  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 glass rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
```
- **Lines 26-32**: 
  - Mobile menu button (only visible on small screens)
  - Toggles sidebar open/close
  - Shows X icon when open, Menu icon when closed

```javascript
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 glass z-40 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
```
- **Lines 34-39**: 
  - Sidebar with fixed position
  - Hidden on mobile by default (translated off-screen)
  - Always visible on large screens
  - Smooth transition animation

```javascript
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            SalesAI
          </h1>
          <p className="text-gray-400 text-sm mt-1">E-Commerce Prediction</p>
        </div>
```
- **Lines 40-45**: 
  - Logo/brand area
  - Gradient text effect for modern look

```javascript
        <nav className="mt-8 px-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`sidebar-link ${isActive ? 'active' : ''}`}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
```
- **Lines 47-66**: 
  - Navigation menu
  - Maps over menu items to create links
  - Highlights active link based on current path
  - Closes sidebar on mobile when link is clicked

---

### File: `frontend/src/index.css`

**Purpose**: Global CSS styles and Tailwind configuration.

**Line-by-Line Explanation**:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
- **Lines 1-3**: 
  - Imports Tailwind CSS layers
  - Base: Default styles (reset, typography)
  - Components: Reusable component classes
  - Utilities: Utility classes for rapid development

```css
@layer base {
  body {
    @apply bg-darker text-white;
  }
}
```
- **Lines 5-9**: 
  - Sets default body styles
  - Dark background and white text
  - Uses Tailwind's @apply directive

```css
@layer components {
  .glass {
    @apply bg-white/10 backdrop-blur-md border border-white/20;
  }
```
- **Lines 11-14**: 
  - Glass morphism effect
  - Semi-transparent background with blur
  - Subtle border for depth

```css
  .glass-card {
    @apply glass rounded-2xl p-6 shadow-xl;
  }
```
- **Lines 16-18**: 
  - Card component with glass effect
  - Rounded corners, padding, and shadow

```css
  .btn-primary {
    @apply bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl;
  }
```
- **Lines 20-22**: 
  - Primary button style
  - Gradient background
  - Hover effects with opacity change
  - Smooth transitions

```css
  .input-field {
    @apply w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all;
  }
```
- **Lines 28-30**: 
  - Input field style
  - Semi-transparent background
  - Focus ring for accessibility
  - Smooth transitions

---

### File: `frontend/package.json`

**Purpose**: Lists frontend dependencies and scripts.

**Key Dependencies**:
- `react`: UI library
- `react-dom`: React DOM renderer
- `react-router-dom`: Routing library
- `axios`: HTTP client
- `recharts`: Chart library
- `lucide-react`: Icon library
- `tailwindcss`: CSS framework

**Scripts**:
- `start`: Start development server
- `build`: Create production build
- `test`: Run tests

---

## Machine Learning Documentation

### File: `ml/generate_dataset.py`

**Purpose**: Generates synthetic e-commerce sales data for ML training.

**Line-by-Line Explanation**:

```python
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random
```
- **Lines 6-9**: Import statements for data generation

```python
np.random.seed(42)
random.seed(42)
```
- **Lines 12-13**: 
  - Sets random seeds for reproducibility
  - Same dataset will be generated every time

```python
NUM_RECORDS = 5000
START_DATE = datetime(2022, 1, 1)
END_DATE = datetime(2024, 12, 31)
```
- **Lines 16-18**: Configuration for dataset generation

```python
PRODUCT_CATEGORIES = [
    'Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books',
    'Beauty', 'Toys', 'Automotive', 'Food', 'Furniture'
]

REGIONS = ['North', 'South', 'East', 'West', 'Central']
```
- **Lines 20-27**: Lists of possible values for categorical features

```python
data = []

for i in range(NUM_RECORDS):
    # Generate random date
    random_days = random.randint(0, (END_DATE - START_DATE).days)
    order_date = START_DATE + timedelta(days=random_days)
```
- **Lines 29-35**: 
  - Generates random date within date range
  - Each record gets a random order date

```python
    # Select random category
    category = random.choice(PRODUCT_CATEGORIES)
    
    # Generate quantity (1-10)
    quantity = random.randint(1, 10)
```
- **Lines 37-41**: 
  - Randomly selects product category
  - Random quantity between 1 and 10

```python
    # Generate price based on category
    if category == 'Electronics':
        price = round(random.uniform(50, 2000), 2)
    elif category == 'Furniture':
        price = round(random.uniform(100, 1500), 2)
    elif category == 'Automotive':
        price = round(random.uniform(30, 800), 2)
    elif category == 'Sports':
        price = round(random.uniform(20, 500), 2)
    else:
        price = round(random.uniform(10, 200), 2)
```
- **Lines 43-53**: 
  - Generates realistic price based on category
  - Different categories have different price ranges
  - Makes dataset more realistic

```python
    # Generate discount (0-30%)
    discount = round(random.uniform(0, 30), 2)
    
    # Calculate sales
    sales = round(quantity * price * (1 - discount / 100), 2)
```
- **Lines 55-59**: 
  - Random discount percentage
  - Calculates sales based on quantity, price, and discount

```python
    # Calculate profit (10-25% of sales)
    profit_margin = random.uniform(0.10, 0.25)
    profit = round(sales * profit_margin, 2)
```
- **Lines 61-63**: 
  - Random profit margin between 10-25%
  - Calculates profit based on sales

```python
    # Select region
    region = random.choice(REGIONS)
    
    # Generate shipping cost (5-50)
    shipping_cost = round(random.uniform(5, 50), 2)
```
- **Lines 65-69**: 
  - Random region
  - Random shipping cost

```python
    # Create record
    record = {
        'Order_ID': f'ORD-{i+1:05d}',
        'Product_Category': category,
        'Quantity': quantity,
        'Price': price,
        'Discount': discount,
        'Region': region,
        'Sales': sales,
        'Profit': profit,
        'Shipping_Cost': shipping_cost,
        'Date': order_date.strftime('%Y-%m-%d')
    }
    
    data.append(record)
```
- **Lines 71-85**: 
  - Creates dictionary with all fields
  - Order ID formatted with leading zeros
  - Date formatted as string
  - Appends record to data list

```python
df = pd.DataFrame(data)
df.to_csv('../data/ecommerce_sales_data.csv', index=False)
```
- **Lines 87-91**: 
  - Converts list to pandas DataFrame
  - Saves to CSV file in data directory

---

### File: `ml/train_model.py`

**Purpose**: Trains ML model on sales data and saves the best model.

**Line-by-Line Explanation**:

```python
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import joblib
import warnings
warnings.filterwarnings('ignore')
```
- **Lines 6-16**: Import statements for ML training

```python
df = pd.read_csv('../data/ecommerce_sales_data.csv')
```
- **Line 20**: Loads the generated dataset

```python
df['Date'] = pd.to_datetime(df['Date'])
```
- **Line 30**: Converts date string to datetime object

```python
df['Year'] = df['Date'].dt.year
df['Month'] = df['Date'].dt.month
df['Day'] = df['Date'].dt.day
df['DayOfWeek'] = df['Date'].dt.dayofweek
```
- **Lines 33-36**: 
  - Extracts temporal features from date
  - These features help the model understand seasonal patterns

```python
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
```
- **Lines 38-49**: 
  - Creates season feature from month
  - Seasonal patterns are important for sales prediction

```python
label_encoders = {}

categorical_cols = ['Product_Category', 'Region', 'Season']
for col in categorical_cols:
    le = LabelEncoder()
    df[col + '_Encoded'] = le.fit_transform(df[col])
    label_encoders[col] = le
```
- **Lines 52-59**: 
  - Encodes categorical variables to numerical
  - Saves encoders for later use in predictions
  - Critical for consistent encoding between training and prediction

```python
feature_cols = [
    'Quantity', 'Price', 'Discount', 'Shipping_Cost',
    'Product_Category_Encoded', 'Region_Encoded',
    'Year', 'Month', 'Day', 'DayOfWeek', 'Season_Encoded'
]

X = df[feature_cols]
y = df['Sales']
```
- **Lines 62-69**: 
  - Defines feature columns to use for training
  - X = features, y = target (sales)

```python
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
```
- **Lines 75-78**: 
  - Splits data into training (80%) and testing (20%) sets
  - Random state ensures reproducibility

```python
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)
```
- **Lines 83-85**: 
  - Scales features to have zero mean and unit variance
  - Important for many ML algorithms
  - Fit on training data only, transform both train and test

```python
models = {
    'Linear Regression': LinearRegression(),
    'Decision Tree': DecisionTreeRegressor(random_state=42),
    'Random Forest': RandomForestRegressor(n_estimators=100, random_state=42),
    'Gradient Boosting': GradientBoostingRegressor(n_estimators=100, random_state=42)
}
```
- **Lines 88-93**: 
  - Defines 4 different ML models to compare
  - Each model has different strengths

```python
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
```
- **Lines 99-112**: 
  - Trains each model
  - Makes predictions on test set
  - Calculates evaluation metrics

```python
    results[name] = {
        'MAE': mae,
        'MSE': mse,
        'RMSE': rmse,
        'R2': r2,
        'model': model
    }
```
- **Lines 114-120**: 
  - Stores results for each model
  - Includes metrics and trained model

```python
best_model_name = max(results.keys(), key=lambda x: results[x]['R2'])
best_model = results[best_model_name]['model']
```
- **Lines 142-143**: 
  - Selects best model based on R² score
  - R² measures how well model explains variance in data

```python
import os
models_dir = '../models'
if not os.path.exists(models_dir):
    os.makedirs(models_dir)
    print(f"Created directory: {models_dir}")
```
- **Lines 152-157**: 
  - Creates models directory if it doesn't exist
  - Ensures save location exists

```python
joblib.dump(best_model, '../models/sales_prediction_model.pkl')
joblib.dump(scaler, '../models/scaler.pkl')
joblib.dump(label_encoders, '../models/label_encoders.pkl')
joblib.dump(feature_cols, '../models/feature_cols.pkl')
```
- **Lines 159-167**: 
  - Saves model and preprocessing objects
  - These are loaded by backend for predictions
  - Critical for consistent predictions

```python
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

joblib.dump(metadata, '../models/model_metadata.pkl')
```
- **Lines 176-188**: 
  - Saves model metadata
  - Includes model name, features, and performance metrics
  - Used for model information endpoint

---

## Configuration Files

### File: `frontend/.env`

**Purpose**: Environment variables for frontend.

```
REACT_APP_API_URL=http://localhost:5000
```
- Backend API URL
- Change to production URL when deploying

### File: `frontend/vercel.json`

**Purpose**: Vercel deployment configuration.

- Defines build settings
- Sets up routing for single-page app
- Configures environment variables

### File: `backend/replit.nix`

**Purpose**: Replit deployment dependencies.

- Lists Python packages needed on Replit
- Ensures all dependencies are installed

### File: `backend/.replit`

**Purpose**: Replit run command.

- Specifies command to start the backend
- Uses virtual environment Python

---

## Deployment Guide

### Local Development

**Backend**:
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux
pip install -r requirements.txt
python app.py
```

**Frontend**:
```bash
cd frontend
npm install
npm start
```

### Production Deployment

**Frontend (Vercel)**:
1. Push frontend code to GitHub
2. Import project in Vercel
3. Set `REACT_APP_API_URL` environment variable
4. Deploy

**Backend (Replit)**:
1. Create new Replit
2. Upload backend files
3. Set `MONGO_URI` environment variable
4. Run

**MongoDB Atlas**:
1. Create free MongoDB Atlas account
2. Create cluster
3. Get connection string
4. Add to backend .env file

---

## Common Issues and Solutions

### Issue: "ML model not loaded"
**Solution**: Ensure model files exist in `models/` directory. Run `train_model.py` to generate them.

### Issue: "MongoDB connection error"
**Solution**: Check MongoDB connection string in `.env` file. Ensure IP whitelist includes your IP.

### Issue: Frontend can't connect to backend
**Solution**: Check `REACT_APP_API_URL` in frontend `.env`. Ensure backend is running on correct port.

### Issue: "Module not found" errors
**Solution**: Run `npm install` in frontend and `pip install -r requirements.txt` in backend.

### Issue: Prediction returns wrong values
**Solution**: Ensure label encoders match between training and prediction. Re-train model if data structure changed.

---

## Summary

This project demonstrates:
- **Full-stack development**: React frontend + Flask backend
- **Machine Learning**: Gradient Boosting with 99.57% accuracy
- **Database integration**: MongoDB Atlas for cloud storage
- **Professional code**: Error handling, logging, documentation
- **Deployment ready**: Configured for Vercel and Replit

**Key Features**:
- Real-time sales prediction
- Interactive dashboard with charts
- Multiple ML models compared
- Cloud database integration
- Modern glassmorphism UI
- Responsive design
- Professional error handling

**For Lab Finals**:
- Explain the ML pipeline (data → training → prediction)
- Discuss model selection (why Gradient Boosting?)
- Show API endpoints and their purposes
- Demonstrate prediction flow
- Explain database integration
- Discuss deployment strategy

Good luck with your lab final! 🚀
