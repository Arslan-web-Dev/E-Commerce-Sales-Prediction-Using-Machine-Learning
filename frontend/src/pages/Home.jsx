import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  Brain, 
  Database,
  ArrowRight,
  Zap,
  Shield,
  Globe
} from 'lucide-react';

const Home = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-16 lg:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              E-Commerce Sales Prediction
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Harness the power of Machine Learning to predict sales, optimize inventory, 
            and make data-driven business decisions.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/prediction" className="btn-primary">
              Get Started <ArrowRight className="inline ml-2" size={20} />
            </Link>
            <Link to="/dashboard" className="btn-secondary">
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="kpi-card text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center">
              <Brain size={32} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
            <p className="text-gray-400 text-sm">
              Advanced ML algorithms for accurate sales predictions
            </p>
          </div>

          <div className="kpi-card text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center">
              <BarChart3 size={32} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Real-time Analytics</h3>
            <p className="text-gray-400 text-sm">
              Interactive dashboards with live data visualization
            </p>
          </div>

          <div className="kpi-card text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center">
              <Database size={32} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Cloud Database</h3>
            <p className="text-gray-400 text-sm">
              Secure MongoDB Atlas integration for data storage
            </p>
          </div>

          <div className="kpi-card text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center">
              <Zap size={32} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Fast Predictions</h3>
            <p className="text-gray-400 text-sm">
              Lightning-fast API responses for instant insights
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-card text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center text-2xl font-bold">
              1
            </div>
            <h3 className="text-xl font-semibold mb-3">Input Data</h3>
            <p className="text-gray-400">
              Enter product details like category, quantity, price, and region
            </p>
          </div>

          <div className="glass-card text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-secondary/20 rounded-full flex items-center justify-center text-2xl font-bold">
              2
            </div>
            <h3 className="text-xl font-semibold mb-3">ML Processing</h3>
            <p className="text-gray-400">
              Our trained Gradient Boosting model analyzes the input
            </p>
          </div>

          <div className="glass-card text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center text-2xl font-bold">
              3
            </div>
            <h3 className="text-xl font-semibold mb-3">Get Results</h3>
            <p className="text-gray-400">
              Receive accurate sales predictions and profit estimates
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-12">Technology Stack</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="glass-card">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Globe size={20} className="text-primary" />
              Frontend
            </h3>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li>• React JS</li>
              <li>• Tailwind CSS</li>
              <li>• Recharts</li>
              <li>• Axios</li>
            </ul>
          </div>

          <div className="glass-card">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Shield size={20} className="text-secondary" />
              Backend
            </h3>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li>• Flask (Python)</li>
              <li>• Flask-CORS</li>
              <li>• REST API</li>
              <li>• PyMongo</li>
            </ul>
          </div>

          <div className="glass-card">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Brain size={20} className="text-accent" />
              Machine Learning
            </h3>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li>• Scikit-learn</li>
              <li>• Gradient Boosting</li>
              <li>• Pandas & NumPy</li>
              <li>• Joblib</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="glass-card text-center py-12">
        <h2 className="text-3xl font-bold mb-4">Ready to Predict Sales?</h2>
        <p className="text-gray-300 mb-6">
          Start making data-driven decisions for your e-commerce business today
        </p>
        <Link to="/prediction" className="btn-primary">
          Try Prediction Now <ArrowRight className="inline ml-2" size={20} />
        </Link>
      </section>
    </div>
  );
};

export default Home;
