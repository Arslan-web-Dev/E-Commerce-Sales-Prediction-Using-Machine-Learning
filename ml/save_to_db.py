"""
=============================================================================
  E-Commerce Sales Database Uploader
  Loads the generated 1,000,000 records from CSV and inserts them into MongoDB
  Author  : Production-Level Uploader
=============================================================================
"""

import pandas as pd
import numpy as np
import os
import time
import dns.resolver
from pymongo import MongoClient
from dotenv import load_dotenv

# DNS SRV resolution patch for MongoDB Atlas on routers with packet compression/corruption issues
try:
    custom_resolver = dns.resolver.Resolver()
    custom_resolver.nameservers = ['8.8.8.8', '1.1.1.1']
    dns.resolver.default_resolver = custom_resolver
    print("[INFO] Applied DNS SRV resolution patch (using Google/Cloudflare DNS).")
except Exception as e:
    print(f"[WARNING] Could not apply DNS patch: {e}")

# Path configurations
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ENV_PATH = os.path.join(BASE_DIR, "..", "backend", ".env")
CSV_PATH = os.path.join(BASE_DIR, "..", "data", "ecommerce_sales_dataset_1m.csv")

# Load environment variables from backend/.env
if os.path.exists(ENV_PATH):
    load_dotenv(ENV_PATH)
    print(f"[INFO] Loaded environment variables from {ENV_PATH}")
else:
    print(f"[WARNING] .env file not found at {ENV_PATH}. Falling back to default environment variables.")

# MongoDB Configuration
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/").strip()
DB_NAME = os.getenv("DB_NAME", "ecommerce_sales").strip()
COLLECTION_NAME = "sales_data"

# Batching configuration
BATCH_SIZE = 10_000  # Number of records to insert per batch

def main():
    print("=" * 65)
    print("   E-COMMERCE SALES DATABASE UPLOADER")
    print(f"   Source : {CSV_PATH}")
    print(f"   Target : MongoDB Collection '{COLLECTION_NAME}'")
    print("=" * 65)

    if not os.path.exists(CSV_PATH):
        print(f"[ERROR] Source CSV file not found at: {CSV_PATH}")
        print("Please run 'generate_dataset.py' first to generate the dataset.")
        return

    # 1. Connect to MongoDB
    print("\n[INFO] Connecting to MongoDB...")
    try:
        # Connect to MongoDB client with a 10-second timeout for ping
        client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=10000)
        # Ping the server to check connectivity
        client.admin.command('ping')
        db = client[DB_NAME]
        collection = db[COLLECTION_NAME]
        print(f"  *  Connected successfully to: {MONGO_URI.split('@')[-1] if '@' in MONGO_URI else MONGO_URI}")
        print(f"  *  Database: '{DB_NAME}' | Collection: '{COLLECTION_NAME}'")
    except Exception as e:
        print(f"[ERROR] Failed to connect to MongoDB: {e}")
        return

    # 2. Confirming and clearing existing data for a clean slate
    print(f"\n[INFO] Clearing existing data in '{COLLECTION_NAME}' collection for a fresh import...")
    try:
        count_before = collection.count_documents({})
        if count_before > 0:
            print(f"  >  Found {count_before:,} existing records. Deleting them...")
            collection.drop()
            print("  *  Existing collection dropped successfully.")
            # Recreate indices for optimal query performance
            print("[INFO] Recreating database indexes...")
            collection.create_index("Order_ID", unique=True)
            collection.create_index("Product_Category")
            collection.create_index("Region")
            collection.create_index("Order_Date")
            print("  *  Indexes recreated successfully.")
        else:
            print("  *  Collection is already empty.")
    except Exception as e:
        print(f"[WARNING] Could not drop or clear collection: {e}")

    # 3. Read and upload in chunks
    print("\n[INFO] Starting data upload to database...")
    start_time = time.time()
    
    try:
        # Get total number of rows first to track progress accurately
        total_rows = 15_000  # Limited to 15K to fit safely within the MongoDB Atlas 512MB free tier quota
        rows_uploaded = 0

        # Read CSV in chunks
        chunk_reader = pd.read_csv(CSV_PATH, chunksize=BATCH_SIZE, nrows=total_rows)

        for i, chunk in enumerate(chunk_reader):
            chunk_start = time.time()
            
            # Clean data: Replace NaN/NaT values with None (stored as null in MongoDB)
            # This is crucial for seamless JSON serialization in Flask
            chunk_cleaned = chunk.replace({np.nan: None})

            # Convert rows to a list of dicts
            records = chunk_cleaned.to_dict(orient="records")

            # Bulk insert into MongoDB
            collection.insert_many(records, ordered=False)

            rows_uploaded += len(records)
            pct = (rows_uploaded / total_rows) * 100
            elapsed = time.time() - start_time
            rate = rows_uploaded / elapsed if elapsed > 0 else 0
            eta_secs = (total_rows - rows_uploaded) / rate if rate > 0 else 0

            print(f"  >  Uploaded {rows_uploaded:>9,} / {total_rows:,} records "
                  f"({pct:5.1f}%) | "
                  f"Batch Speed: {len(records) / (time.time() - chunk_start):,.0f} recs/s | "
                  f"ETA: {eta_secs:.0f}s")

        total_elapsed = time.time() - start_time
        print(f"\n[DONE] Database upload completed in {total_elapsed:.1f}s!")
        print(f"  *  Total rows in collection: {collection.count_documents({}):,}")
        print(f"  *  Average Upload Speed: {total_rows / total_elapsed:,.0f} records/s\n")

    except Exception as e:
        print(f"\n[ERROR] An error occurred during database upload: {e}")
    finally:
        client.close()
        print("[INFO] Database connection closed.")
        print("=" * 65 + "\n")

if __name__ == "__main__":
    main()
