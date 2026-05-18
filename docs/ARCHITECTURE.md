# Architecture Diagram & Flowchart Explanation

Detailed explanation of the system architecture and data flow for the E-Commerce Sales Prediction project.

## 🏗️ System Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     USER BROWSER                             │
│                  (React Frontend)                            │
│                      Vercel                                  │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTPS Request
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                   FLASK BACKEND API                           │
│                     Replit                                    │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  REST API Endpoints                                   │  │
│  │  - POST /predict                                      │  │
│  │  - GET /sales                                         │  │
│  │  - GET /analytics                                     │  │
│  │  - POST /add-data                                     │  │
│  │  - GET /top-products                                  │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  ML Model Integration                                │  │
│  │  - Gradient Boosting Regressor                       │  │
│  │  - Preprocessing Pipeline                            │  │
│  │  - Feature Engineering                               │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────┬──────────────────────────────────────┘
                       │ PyMongo
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                MONGODB ATLAS DATABASE                         │
│                   Cloud NoSQL                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Collections                                         │  │
│  │  - sales_data                                        │  │
│  │  - predictions                                       │  │
│  │  - analytics                                         │  │
│  │  - users (optional)                                  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### Three-Tier Architecture

#### Tier 1: Presentation Layer (Frontend)
- **Technology**: React JS
- **Hosting**: Vercel
- **Responsibilities**:
  - User interface rendering
  - User input collection
  - Data visualization (charts, graphs)
  - API communication via Axios
  - Client-side routing

#### Tier 2: Application Layer (Backend)
- **Technology**: Flask (Python)
- **Hosting**: Replit
- **Responsibilities**:
  - REST API implementation
  - ML model inference
  - Data preprocessing
  - Business logic
  - Database operations
  - CORS handling

#### Tier 3: Data Layer (Database)
- **Technology**: MongoDB Atlas
- **Type**: NoSQL Document Database
- **Responsibilities**:
  - Data persistence
  - Query execution
  - Data indexing
  - Backup and recovery
  - Security management

## 🔄 Data Flow Diagrams

### Flow 1: Sales Prediction Flow

```
┌──────────┐
│   User   │
└────┬─────┘
     │
     │ 1. Enters product details
     │    (category, quantity, price, etc.)
     ▼
┌─────────────────────┐
│  React Frontend     │
│  Prediction Page    │
└────┬────────────────┘
     │
     │ 2. POST /predict
     │    JSON payload
     ▼
┌─────────────────────┐
│  Flask Backend      │
│  API Endpoint      │
└────┬────────────────┘
     │
     │ 3. Preprocess input
     │    - Encode categories
     │    - Scale features
     │    - Engineer features
     ▼
┌─────────────────────┐
│  ML Model           │
│  Gradient Boosting  │
└────┬────────────────┘
     │
     │ 4. Generate prediction
     │    - Sales amount
     │    - Profit estimate
     ▼
┌─────────────────────┐
│  Flask Backend      │
│  Response Handler   │
└────┬────────────────┘
     │
     │ 5. Store in MongoDB
     │    predictions collection
     ▼
┌─────────────────────┐
│  MongoDB Atlas      │
│  Database           │
└────┬────────────────┘
     │
     │ 6. Return JSON response
     ▼
┌─────────────────────┐
│  React Frontend     │
│  Display Results    │
└────┬────────────────┘
     │
     │ 7. Show prediction to user
     ▼
┌──────────┐
│   User   │
└──────────┘
```

### Flow 2: Dashboard Analytics Flow

```
┌──────────┐
│   User   │
└────┬─────┘
     │
     │ 1. Navigates to Dashboard
     ▼
┌─────────────────────┐
│  React Frontend     │
│  Dashboard Page     │
└────┬────────────────┘
     │
     │ 2. GET /analytics
     ▼
┌─────────────────────┐
│  Flask Backend      │
│  Analytics Endpoint │
└────┬────────────────┘
     │
     │ 3. Query MongoDB
     │    - Aggregate sales data
     │    - Calculate metrics
     │    - Group by category/region
     ▼
┌─────────────────────┐
│  MongoDB Atlas      │
│  Aggregation Pipeline│
└────┬────────────────┘
     │
     │ 4. Return analytics data
     ▼
┌─────────────────────┐
│  Flask Backend      │
│  JSON Response      │
└────┬────────────────┘
     │
     │ 5. Send to frontend
     ▼
┌─────────────────────┐
│  React Frontend     │
│  Render Charts      │
│  - Line Chart       │
│  - Bar Chart        │
│  - Pie Chart        │
└────┬────────────────┘
     │
     │ 6. Display KPIs
     ▼
┌──────────┐
│   User   │
└──────────┘
```

### Flow 3: ML Training Flow

```
┌─────────────────────┐
│  Raw Dataset        │
│  CSV File           │
└────┬────────────────┘
     │
     │ 1. Load data with Pandas
     ▼
┌─────────────────────┐
│  Data Cleaning      │
│  - Check missing    │
│  - Validate types   │
└────┬────────────────┘
     │
     │ 2. Feature Engineering
     ▼
┌─────────────────────┐
│  Feature Creation   │
│  - Temporal features│
│  - Seasonal patterns│
│  - Encode categories│
└────┬────────────────┘
     │
     │ 3. Feature Scaling
     ▼
┌─────────────────────┐
│  StandardScaler     │
│  - Normalize data   │
│  - Zero mean, unit  │
│    variance         │
└────┬────────────────┘
     │
     │ 4. Train-Test Split
     ▼
┌─────────────────────┐
│  Split Data         │
│  - 80% Training     │
│  - 20% Testing      │
└────┬────────────────┘
     │
     │ 5. Train Models
     ▼
┌─────────────────────┐
│  Model Training     │
│  - Linear Regression│
│  - Decision Tree    │
│  - Random Forest    │
│  - Gradient Boosting│
└────┬────────────────┘
     │
     │ 6. Evaluate Models
     ▼
┌─────────────────────┐
│  Model Evaluation    │
│  - R² Score         │
│  - MAE, MSE, RMSE   │
└────┬────────────────┘
     │
     │ 7. Select Best Model
     ▼
┌─────────────────────┐
│  Best Model         │
│  Gradient Boosting  │
│  (99.57% R²)        │
└────┬────────────────┘
     │
     │ 8. Save Artifacts
     ▼
┌─────────────────────┐
│  Model Files        │
│  - .pkl files       │
│  - Scaler           │
│  - Encoders         │
│  - Metadata         │
└─────────────────────┘
```

## 📊 Component Details

### Frontend Components

#### 1. App Component
- **Purpose**: Root component with routing
- **Technology**: React Router DOM
- **Routes**: Home, Dashboard, Prediction, Analytics, About

#### 2. Layout Component
- **Purpose**: Wrapper for all pages
- **Components**: Sidebar, Main Content Area
- **Responsiveness**: Mobile sidebar toggle

#### 3. Sidebar Component
- **Purpose**: Navigation menu
- **Features**: Active route highlighting, mobile responsive
- **Icons**: Lucide React icons

#### 4. Page Components
- **Home**: Landing page with project overview
- **Dashboard**: KPI cards and charts
- **Prediction**: Input form and results display
- **Analytics**: Deep insights and forecasts
- **About**: Project information

### Backend Components

#### 1. Flask Application
- **Purpose**: Main application server
- **Configuration**: CORS, MongoDB connection
- **Error Handling**: Try-except blocks, status codes

#### 2. API Endpoints
- **POST /predict**: Sales prediction
- **GET /sales**: Retrieve sales data
- **GET /analytics**: Analytics data
- **POST /add-data**: Add new data
- **GET /top-products**: Top products
- **GET /model-info**: Model information

#### 3. ML Model Integration
- **Model Loading**: Joblib deserialization
- **Preprocessing**: Feature scaling, encoding
- **Prediction**: Model inference
- **Response Formatting**: JSON output

#### 4. Database Integration
- **Connection**: PyMongo client
- **Operations**: CRUD operations
- **Aggregation**: Complex queries
- **Error Handling**: Connection errors

### Database Schema

#### sales_data Collection
```javascript
{
  _id: ObjectId,
  Order_ID: String,
  Product_Category: String,
  Quantity: Number,
  Price: Number,
  Discount: Number,
  Region: String,
  Sales: Number,
  Profit: Number,
  Shipping_Cost: Number,
  Date: Date,
  created_at: Date
}
```

#### predictions Collection
```javascript
{
  _id: ObjectId,
  product_category: String,
  quantity: Number,
  price: Number,
  discount: Number,
  region: String,
  month: Number,
  shipping_cost: Number,
  predicted_sales: Number,
  predicted_profit: Number,
  timestamp: Date
}
```

#### analytics Collection
```javascript
{
  _id: ObjectId,
  total_sales: Number,
  total_profit: Number,
  total_orders: Number,
  category_sales: Object,
  region_sales: Object,
  monthly_trends: Array,
  updated_at: Date
}
```

## 🔐 Security Architecture

### Authentication & Authorization
- **Current**: No authentication (demo version)
- **Future**: JWT tokens, user roles
- **Database**: IP whitelisting, user authentication

### Data Security
- **Environment Variables**: Sensitive data in .env
- **HTTPS**: Encrypted communication
- **Input Validation**: Backend validation
- **SQL Injection**: NoSQL reduces risk
- **CORS**: Configured allowed origins

### API Security
- **Rate Limiting**: Can be implemented
- **Request Validation**: Input sanitization
- **Error Messages**: Generic error responses
- **Logging**: Request logging for monitoring

## 🚀 Deployment Architecture

### Frontend Deployment (Vercel)
```
GitHub Repository
       ↓
   Vercel Build
       ↓
   npm run build
       ↓
   Static Files
       ↓
   Global CDN
       ↓
   HTTPS Endpoint
```

### Backend Deployment (Replit)
```
Replit Environment
       ↓
   File Upload
       ↓
   pip install
       ↓
   Python Server
       ↓
   Webview URL
       ↓
   HTTPS Endpoint
```

### Database Deployment (MongoDB Atlas)
```
MongoDB Atlas Console
       ↓
   Cluster Creation
       ↓
   User Configuration
       ↓
   IP Whitelisting
       ↓
   Connection String
       ↓
   Cloud Database
```

## 📈 Performance Considerations

### Frontend Optimization
- **Code Splitting**: Lazy loading components
- **Image Optimization**: WebP format
- **Caching**: Browser caching
- **CDN**: Vercel global CDN
- **Bundle Size**: Minified JavaScript

### Backend Optimization
- **Model Caching**: Load once, reuse
- **Connection Pooling**: MongoDB connection reuse
- **Async Operations**: Non-blocking I/O
- **Response Compression**: Gzip compression

### Database Optimization
- **Indexing**: Query optimization
- **Aggregation Pipeline**: Efficient queries
- **Connection Pooling**: Reuse connections
- **Read Replicas**: Scalability (future)

## 🔧 Scalability Architecture

### Horizontal Scaling
- **Frontend**: Vercel auto-scales
- **Backend**: Multiple Replit instances
- **Database**: MongoDB Atlas scaling

### Vertical Scaling
- **Frontend**: More powerful build servers
- **Backend**: Upgrade Replit plan
- **Database**: Upgrade MongoDB tier

### Load Balancing (Future)
- **API Gateway**: Route requests
- **Load Balancer**: Distribute traffic
- **Caching Layer**: Redis for frequent queries

## 📝 Communication Protocols

### Frontend-Backend Communication
- **Protocol**: HTTP/HTTPS
- **Format**: JSON
- **Method**: RESTful API
- **Library**: Axios

### Backend-Database Communication
- **Protocol**: MongoDB Wire Protocol
- **Driver**: PyMongo
- **Authentication**: SCRAM
- **Encryption**: TLS

### External APIs (Future)
- **Payment Gateways**: Stripe API
- **Email Services**: SendGrid API
- **Analytics**: Google Analytics API

## 🎯 Technology Rationale

### Why React?
- Component-based architecture
- Virtual DOM for performance
- Large ecosystem
- Easy state management
- Great developer tools

### Why Flask?
- Lightweight and simple
- Python ecosystem
- Easy to learn
- Flexible and extensible
- Good for APIs

### Why MongoDB?
- Flexible schema
- Document-based
- Scalable
- Free tier available
- Good for JavaScript/Python

### Why Gradient Boosting?
- High accuracy
- Handles non-linear relationships
- Robust to overfitting
- Fast inference
- Interpretable feature importance

## 🔄 State Management

### Frontend State
- **Local State**: useState hooks
- **Context**: Not implemented (can be added)
- **Server State**: API responses
- **URL State**: React Router

### Backend State
- **Model State**: Loaded in memory
- **Database State**: MongoDB
- **Session State**: Not implemented (can be added)
- **Cache State**: Not implemented (can be added)

## 📊 Monitoring & Logging

### Frontend Monitoring
- **Console Logging**: Browser console
- **Error Tracking**: Can add Sentry
- **Performance**: Vercel Analytics
- **User Behavior**: Can add Google Analytics

### Backend Monitoring
- **Application Logs**: Console output
- **Error Logging**: Try-except blocks
- **Performance**: Response time tracking
- **Database Logs**: MongoDB Atlas logs

### Database Monitoring
- **Metrics**: MongoDB Atlas dashboard
- **Performance**: Query optimization
- **Storage**: Data usage tracking
- **Backups**: Automated backups

---

This architecture provides a solid foundation for a production-ready ML application with room for future enhancements and scaling.
