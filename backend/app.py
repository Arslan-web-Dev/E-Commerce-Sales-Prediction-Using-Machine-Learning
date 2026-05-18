"""
E-Commerce Sales Prediction - Flask Backend API
REST API for sales prediction and analytics
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd
from datetime import datetime
import os
import dns.resolver
from pymongo import MongoClient
from dotenv import load_dotenv
import requests
from bs4 import BeautifulSoup
import re

# DNS SRV resolution patch for MongoDB Atlas on routers with packet compression/corruption issues
try:
    custom_resolver = dns.resolver.Resolver()
    custom_resolver.nameservers = ['8.8.8.8', '1.1.1.1']
    dns.resolver.default_resolver = custom_resolver
    print("[INFO] Applied DNS SRV resolution patch for MongoDB connection.")
except Exception as e:
    print(f"[WARNING] Could not apply DNS patch: {e}")

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# MongoDB Configuration
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/')
DB_NAME = 'ecommerce_sales'

# Initialize MongoDB client
try:
    client = MongoClient(MONGO_URI)
    db = client[DB_NAME]
    print("Connected to MongoDB successfully")
except Exception as e:
    print(f"MongoDB connection error: {e}")
    client = None
    db = None

# Load ML model and preprocessing objects
import os
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, '..', 'models', 'sales_prediction_model.pkl')
SCALER_PATH = os.path.join(BASE_DIR, '..', 'models', 'scaler.pkl')
LABEL_ENCODERS_PATH = os.path.join(BASE_DIR, '..', 'models', 'label_encoders.pkl')
FEATURE_COLS_PATH = os.path.join(BASE_DIR, '..', 'models', 'feature_cols.pkl')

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
        
        # Get current date for additional features
        current_date = datetime.now()
        year = current_date.year
        day = current_date.day
        day_of_week = current_date.weekday()
        
        # Get season
        season = get_season(month)
        
        # Encode categorical variables
        category_encoded = label_encoders['Product_Category'].transform([product_category])[0]
        region_encoded = label_encoders['Region'].transform([region])[0]
        season_encoded = label_encoders['Season'].transform([season])[0]
        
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

@app.route('/predict', methods=['POST'])
def predict():
    """Predict sales for given product data"""
    try:
        if model is None:
            return jsonify({'error': 'ML model not loaded'}), 500
        
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['product_category', 'quantity', 'price']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Preprocess input
        features_scaled = preprocess_input(data)
        
        if features_scaled is None:
            return jsonify({'error': 'Error preprocessing input data'}), 400
        
        # Make prediction
        predicted_sales = model.predict(features_scaled)[0]
        
        # Calculate predicted profit (assuming 15-25% margin)
        profit_margin = 0.20
        predicted_profit = predicted_sales * profit_margin
        
        # Prepare response
        response = {
            'success': True,
            'prediction': {
                'predicted_sales': round(float(predicted_sales), 2),
                'predicted_profit': round(float(predicted_profit), 2),
                'input_data': data
            }
        }
        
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
        
        return jsonify(response), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/sales', methods=['GET'])
def get_sales():
    """Get sales data from database"""
    try:
        if db is None:
            return jsonify({'error': 'Database not connected'}), 500
        
        # Get query parameters
        limit = request.args.get('limit', 100, type=int)
        category = request.args.get('category')
        region = request.args.get('region')
        
        # Build query
        query = {}
        if category:
            query['Product_Category'] = category
        if region:
            query['Region'] = region
        
        # Fetch data
        sales_data = list(db.sales_data.find(query).limit(limit))
        
        # Convert ObjectId to string
        for sale in sales_data:
            if '_id' in sale:
                sale['_id'] = str(sale['_id'])
        
        return jsonify({
            'success': True,
            'count': len(sales_data),
            'data': sales_data
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/analytics', methods=['GET'])
def get_analytics():
    """Get analytics data"""
    try:
        if db is None:
            # Return sample analytics if database not connected
            return jsonify({
                'success': True,
                'data': {
                    'total_sales': 1250000,
                    'total_profit': 250000,
                    'total_orders': 5000,
                    'average_order_value': 250,
                    'category_sales': {
                        'Electronics': 350000,
                        'Clothing': 200000,
                        'Home & Garden': 180000,
                        'Sports': 150000,
                        'Others': 370000
                    },
                    'region_sales': {
                        'North': 300000,
                        'South': 280000,
                        'East': 250000,
                        'West': 270000,
                        'Central': 150000
                    },
                    'monthly_trends': [
                        {'month': 'Jan', 'sales': 95000},
                        {'month': 'Feb', 'sales': 88000},
                        {'month': 'Mar', 'sales': 105000},
                        {'month': 'Apr', 'sales': 112000},
                        {'month': 'May', 'sales': 120000},
                        {'month': 'Jun', 'sales': 135000}
                    ]
                }
            }), 200
        
        # Calculate analytics from database
        total_sales = db.sales_data.aggregate([
            {'$group': {'_id': None, 'total': {'$sum': '$Sales'}}}
        ])
        
        total_profit = db.sales_data.aggregate([
            {'$group': {'_id': None, 'total': {'$sum': '$Profit'}}}
        ])
        
        total_orders = db.sales_data.count_documents({})
        
        # Get category-wise sales
        category_sales = db.sales_data.aggregate([
            {'$group': {'_id': '$Product_Category', 'total': {'$sum': '$Sales'}}}
        ])
        
        # Get region-wise sales
        region_sales = db.sales_data.aggregate([
            {'$group': {'_id': '$Region', 'total': {'$sum': '$Sales'}}}
        ])
        
        total_sales_list = list(total_sales)
        total_profit_list = list(total_profit)
        category_sales_list = list(category_sales)
        region_sales_list = list(region_sales)
        
        return jsonify({
            'success': True,
            'data': {
                'total_sales': total_sales_list[0]['total'] if total_sales_list else 0,
                'total_profit': total_profit_list[0]['total'] if total_profit_list else 0,
                'total_orders': total_orders,
                'category_sales': {item['_id']: item['total'] for item in category_sales_list},
                'region_sales': {item['_id']: item['total'] for item in region_sales_list}
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/add-data', methods=['POST'])
def add_data():
    """Add new sales data to database"""
    try:
        if db is None:
            return jsonify({'error': 'Database not connected'}), 500
        
        data = request.get_json()
        
        # Add timestamp
        data['created_at'] = datetime.now()
        
        # Insert into database
        result = db.sales_data.insert_one(data)
        
        return jsonify({
            'success': True,
            'message': 'Data added successfully',
            'id': str(result.inserted_id)
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/top-products', methods=['GET'])
def get_top_products():
    """Get top performing products"""
    try:
        if db is None:
            # Return sample data if database not connected
            return jsonify({
                'success': True,
                'data': [
                    {'product': 'Electronics', 'sales': 350000, 'orders': 498},
                    {'product': 'Clothing', 'sales': 200000, 'orders': 490},
                    {'product': 'Home & Garden', 'sales': 180000, 'orders': 505},
                    {'product': 'Sports', 'sales': 150000, 'orders': 516},
                    {'product': 'Automotive', 'sales': 140000, 'orders': 529}
                ]
            }), 200
        
        # Get top products by sales
        top_products = db.sales_data.aggregate([
            {'$group': {
                '_id': '$Product_Category',
                'total_sales': {'$sum': '$Sales'},
                'total_orders': {'$sum': 1}
            }},
            {'$sort': {'total_sales': -1}},
            {'$limit': 10}
        ])
        
        products = []
        for item in top_products:
            products.append({
                'product': item['_id'],
                'sales': item['total_sales'],
                'orders': item['total_orders']
            })
        
        return jsonify({
            'success': True,
            'data': products
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/model-info', methods=['GET'])
def model_info():
    """Get model information"""
    try:
        METADATA_PATH = os.path.join(BASE_DIR, '..', 'models', 'model_metadata.pkl')
        metadata = joblib.load(METADATA_PATH)
        
        return jsonify({
            'success': True,
            'model_info': {
                'model_name': metadata['model_name'],
                'features': metadata['features'],
                'metrics': metadata['metrics']
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/scrape-url', methods=['POST'])
def scrape_url():
    """Scrape product details from a given URL"""
    try:
        data = request.json
        url = data.get('url')
        
        if not url:
            return jsonify({'error': 'URL is required'}), 400
            
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            'Accept-Language': 'en-US,en;q=0.9',
        }
        
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Extract Title
        title = ""
        og_title = soup.find("meta", property="og:title")
        if og_title and og_title.get("content"):
            title = og_title["content"]
        elif soup.title:
            title = soup.title.string
            
        # Extract Price
        price = 0
        product_price = soup.find("meta", property="product:price:amount")
        og_price = soup.find("meta", property="og:price:amount")
        
        if product_price and product_price.get("content"):
            try:
                price = float(product_price["content"])
            except ValueError:
                pass
        elif og_price and og_price.get("content"):
            try:
                price = float(og_price["content"])
            except ValueError:
                pass
        else:
            # Try to find price using regex in the DOM text
            # Look for dollar signs followed by numbers
            text_content = soup.get_text()
            price_match = re.search(r'\$\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)', text_content)
            if price_match:
                try:
                    price_str = price_match.group(1).replace(',', '')
                    price = float(price_str)
                except ValueError:
                    pass
        
        # Infer Category
        categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Beauty', 'Toys', 'Automotive', 'Food', 'Furniture']
        inferred_category = 'Electronics' # default
        
        title_lower = title.lower() if title else ""
        if any(word in title_lower for word in ['shirt', 'dress', 'shoes', 'pants', 'jacket', 'wear', 'apparel']):
            inferred_category = 'Clothing'
        elif any(word in title_lower for word in ['home', 'garden', 'sofa', 'table', 'kitchen', 'decor']):
            inferred_category = 'Home & Garden'
        elif any(word in title_lower for word in ['bike', 'ball', 'sports', 'gym', 'fitness']):
            inferred_category = 'Sports'
        elif any(word in title_lower for word in ['book', 'novel', 'paperback', 'hardcover']):
            inferred_category = 'Books'
        elif any(word in title_lower for word in ['makeup', 'cream', 'perfume', 'beauty', 'skin']):
            inferred_category = 'Beauty'
        elif any(word in title_lower for word in ['toy', 'game', 'puzzle', 'lego']):
            inferred_category = 'Toys'
        elif any(word in title_lower for word in ['car', 'auto', 'tire', 'motor']):
            inferred_category = 'Automotive'
        elif any(word in title_lower for word in ['food', 'snack', 'drink', 'coffee', 'tea']):
            inferred_category = 'Food'
        elif any(word in title_lower for word in ['chair', 'desk', 'bed', 'cabinet', 'furniture']):
            inferred_category = 'Furniture'
        elif any(word in title_lower for word in ['laptop', 'phone', 'tv', 'earbuds', 'speaker', 'pc', 'monitor']):
            inferred_category = 'Electronics'

        return jsonify({
            'success': True,
            'data': {
                'title': title.strip() if title else "",
                'price': price if price > 0 else 100, # default to 100 if couldn't extract
                'category': inferred_category
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
