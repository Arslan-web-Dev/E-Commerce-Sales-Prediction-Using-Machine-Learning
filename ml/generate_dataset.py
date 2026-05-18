"""
=============================================================================
E-Commerce Sales Dataset Generator
  Generates 1,000,000 realistic records for ML & Data Analytics projects
  Author  : Production-Level Generator
  Output  : ecommerce_sales_dataset_1m.csv
=============================================================================
"""

import pandas as pd
import numpy as np
import random
import os
import time
from datetime import datetime, timedelta
import random

# Set random seed for reproducibility
np.random.seed(42)
random.seed(42)

# Configuration
NUM_RECORDS = 15000  # Reduced to 15,000 records to fit free-tier database limits and keep repository lightweight
START_DATE = datetime(2020, 1, 1)
END_DATE = datetime(2024, 12, 31)

# Robust path setup for CSV files
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, '..', 'data')
os.makedirs(DATA_DIR, exist_ok=True)
PATH_DATA = os.path.join(DATA_DIR, 'ecommerce_sales_data.csv')
PATH_DATASET_1M = os.path.join(DATA_DIR, 'ecommerce_sales_dataset_1m.csv')


# Product categories
PRODUCT_CATEGORIES = [
    'Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books',
    'Beauty', 'Toys', 'Automotive', 'Food', 'Furniture'
]

# Regions
REGIONS = ['North', 'South', 'East', 'West', 'Central']

# Generate data
data = []

for i in range(NUM_RECORDS):
    # Generate random date
    random_days = random.randint(0, (END_DATE - START_DATE).days)
    order_date = START_DATE + timedelta(days=random_days)
    
    # Select random category
    category = random.choice(PRODUCT_CATEGORIES)
    
    # Generate quantity (1-10)
    quantity = random.randint(1, 10)
    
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
    
    # Generate discount (0-30%)
    discount = round(random.uniform(0, 30), 2)
    
    # Calculate sales
    sales = round(quantity * price * (1 - discount / 100), 2)
    
    # Calculate profit (10-25% of sales)
    profit_margin = random.uniform(0.10, 0.25)
    profit = round(sales * profit_margin, 2)
    
    # Select region
    region = random.choice(REGIONS)
    
    # Generate shipping cost (based on price and category - more realistic)
    if category in ['Furniture', 'Electronics']:
        shipping_cost = round(random.uniform(10, 100), 2)
    elif category in ['Automotive', 'Home & Garden']:
        shipping_cost = round(random.uniform(15, 80), 2)
    else:
        shipping_cost = round(random.uniform(5, 30), 2)
    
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

# Create DataFrame
df = pd.DataFrame(data)

# Save to CSV
df.to_csv(PATH_DATA, index=False)
df.to_csv(PATH_DATASET_1M, index=False)

print(f"Dataset generated successfully!")
print(f"Total records: {len(df)}")
print(f"Date range: {df['Date'].min()} to {df['Date'].max()}")
print(f"\nDataset shape: {df.shape}")
print(f"\nFirst 5 rows:")
print(df.head())
print(f"\nDataset statistics:")
print(df.describe())
print(f"\nCategory distribution:")
print(df['Product_Category'].value_counts())
print(f"\nRegion distribution:")
print(df['Region'].value_counts())

print(f"\nDataset saved to: ../data/ecommerce_sales_data.csv and ../data/ecommerce_sales_dataset_1m.csv")
