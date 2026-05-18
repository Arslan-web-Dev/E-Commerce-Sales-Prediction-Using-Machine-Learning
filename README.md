# E-Commerce Sales Prediction Using Machine Learning

A production-level full-stack AI application for predicting e-commerce sales using Machine Learning. This project demonstrates a complete ML pipeline from data collection to deployment with a modern web interface.

## 🚀 Project Overview

This project is a comprehensive semester project that combines:
- **Machine Learning**: Gradient Boosting Regressor with 99.57% R² score
- **Full-Stack Development**: React frontend + Flask backend
- **Cloud Integration**: MongoDB Atlas for data storage
- **Real-time Predictions**: REST API for instant sales forecasting

## 📋 Features

- **Real-time Sales Prediction**: AI-powered sales forecasting
- **Interactive Dashboard**: KPI cards, charts, and analytics
- **Multiple ML Models**: Linear Regression, Decision Tree, Random Forest, Gradient Boosting
- **Cloud Database**: MongoDB Atlas integration
- **Modern UI**: Glassmorphism design with Tailwind CSS
- **Responsive Design**: Mobile and desktop friendly
- **REST API**: Flask backend with CORS support

## 🛠️ Technology Stack

### Frontend
- **React JS** - UI framework
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **React Router DOM** - Navigation

### Backend
- **Flask** - Python REST API
- **Flask-CORS** - Cross-origin resource sharing
- **PyMongo** - MongoDB driver

### Machine Learning
- **Scikit-learn** - ML algorithms
- **Pandas** - Data manipulation
- **NumPy** - Numerical computing
- **Joblib** - Model serialization

### Database
- **MongoDB Atlas** - Cloud NoSQL database

## 📁 Project Structure

```
E-COMMERCE SALES PREDICTION/
├── frontend/                 # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Layout.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── pages/          # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Prediction.jsx
│   │   │   ├── Analytics.jsx
│   │   │   └── About.jsx
│   │   ├── services/       # API services
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── backend/                 # Flask backend
│   ├── app.py             # Main Flask application
│   ├── requirements.txt   # Python dependencies
│   └── .env.example       # Environment variables template
├── ml/                     # Machine learning
│   ├── generate_dataset.py
│   └── train_model.py
├── models/                 # Trained models
│   ├── sales_prediction_model.pkl
│   ├── scaler.pkl
│   ├── label_encoders.pkl
│   ├── feature_cols.pkl
│   └── model_metadata.pkl
├── data/                   # Datasets
│   └── ecommerce_sales_data.csv
└── docs/                   # Documentation
```

## 🚀 Installation & Setup

### Prerequisites

- Python 3.8+
- Node.js 16+
- MongoDB Atlas account (free tier)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd E-COMMERCE-SALES-PREDICTION
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env and add your MongoDB Atlas connection string
```

### 3. Train ML Model

```bash
# Navigate to ml directory
cd ml

# Generate dataset
python generate_dataset.py

# Train model
python train_model.py
```

This will:
- Generate a synthetic e-commerce dataset (5,000 records)
- Train 4 ML models and select the best one
- Save the trained model and preprocessing artifacts to `models/` directory

### 4. Start Flask Backend

```bash
# Navigate to backend directory
cd backend

# Activate virtual environment (if not already activated)
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux

# Run Flask app
python app.py
```

The backend will run on `http://localhost:5000`

### 5. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

The frontend will run on `http://localhost:3000`

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API information |
| POST | `/predict` | Predict sales for given product data |
| GET | `/sales` | Get sales data from database |
| GET | `/analytics` | Get analytics data |
| POST | `/add-data` | Add new sales data |
| GET | `/top-products` | Get top performing products |
| GET | `/model-info` | Get model information |

### Example Prediction Request

```json
POST /predict
{
  "product_category": "Electronics",
  "quantity": 5,
  "price": 299.99,
  "discount": 10,
  "region": "North",
  "month": 6,
  "shipping_cost": 15
}
```

### Example Response

```json
{
  "success": true,
  "prediction": {
    "predicted_sales": 1349.96,
    "predicted_profit": 269.99,
    "input_data": { ... }
  }
}
```

## 📊 ML Model Performance

| Model | R² Score | RMSE | MAE |
|-------|----------|------|-----|
| **Gradient Boosting** | **0.9957** | **141.89** | **78.19** |
| Random Forest | 0.9931 | 178.48 | 67.56 |
| Decision Tree | 0.9862 | 253.10 | 110.11 |
| Linear Regression | 0.8107 | 937.38 | 592.08 |

**Best Model**: Gradient Boosting Regressor

## 🎨 Pages

### 1. Home Page
- Project overview and features
- Technology stack showcase
- Call-to-action buttons

### 2. Dashboard Page
- Total sales KPI
- Revenue charts
- Monthly sales trends
- Category-wise analysis
- Region-wise distribution

### 3. Prediction Page
- Product input form
- Real-time prediction
- Sales and profit estimates
- Input summary

### 4. Analytics Page
- Sales forecasting
- Revenue growth analysis
- Customer behavior insights
- Performance metrics

### 5. About Page
- Project description
- ML approach explanation
- Dataset information
- Technologies used

## 🚢 Deployment

### Frontend (Vercel)

1. Push frontend code to GitHub
2. Connect repository to Vercel
3. Set environment variable: `REACT_APP_API_URL`
4. Deploy

### Backend (Replit)

1. Create new Replit
2. Upload backend files
3. Add MongoDB Atlas URI to environment variables
4. Run `python app.py`
5. Get the Replit URL

### Database (MongoDB Atlas)

1. Create free MongoDB Atlas account
2. Create a new cluster
3. Get connection string
4. Add to backend `.env` file

For detailed deployment instructions, see `docs/DEPLOYMENT.md`

## 📝 Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce_sales?retryWrites=true&w=majority
```

### Frontend (.env)
```
REACT_APP_API_URL=https://your-backend-url.replit.co
```

## 🧪 Testing

### Test ML Model
```bash
cd ml
python train_model.py
```

### Test Backend API
```bash
curl http://localhost:5000/
curl -X POST http://localhost:5000/predict -H "Content-Type: application/json" -d '{"product_category":"Electronics","quantity":5,"price":299.99,"discount":10,"region":"North","month":6,"shipping_cost":15}'
```

## 🐛 Troubleshooting

### Backend Issues
- Ensure MongoDB Atlas connection string is correct
- Check if all dependencies are installed
- Verify virtual environment is activated

### Frontend Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check if API URL is set correctly in .env
- Ensure backend is running

### ML Model Issues
- Ensure dataset exists in `data/` directory
- Check if all ML dependencies are installed
- Verify model files are saved in `models/` directory

## 📚 Documentation

- [Deployment Guide](docs/DEPLOYMENT.md)
- [Viva Questions](docs/VIVA_QUESTIONS.md)
- [PPT Presentation](docs/PRESENTATION.md)
- [Architecture Diagram](docs/ARCHITECTURE.md)

## 👥 Team & Contributions

This project was developed as a semester project for demonstrating full-stack ML application development.

## 📄 License

This project is for educational purposes.

## 🙏 Acknowledgments

- Scikit-learn documentation
- Flask documentation
- React documentation
- MongoDB Atlas

---

**Note**: This project uses synthetic data for demonstration purposes. For production use, replace with real e-commerce data.
