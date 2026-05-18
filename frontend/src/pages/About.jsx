import React from 'react';
import { Brain, Database, Code, Target } from 'lucide-react';

const About = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">About This Project</h1>
        <p className="text-gray-400">Learn about the E-Commerce Sales Prediction system</p>
      </div>

      <section className="glass-card">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Target size={24} className="text-primary" />
          Project Overview
        </h2>
        <p className="text-gray-300">
          A comprehensive full-stack ML application for predicting e-commerce sales using 
          advanced regression algorithms. Demonstrates complete ML pipeline from data 
          collection to deployment.
        </p>
      </section>

      <section className="glass-card">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Brain size={24} className="text-secondary" />
          Machine Learning
        </h2>
        <p className="text-gray-300 mb-4">
          Gradient Boosting Regressor selected as best model with 99.57% R² score.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-3 bg-primary/20 rounded-xl text-center">
            <p className="text-xl font-bold text-primary">99.57%</p>
            <p className="text-xs text-gray-400">R² Score</p>
          </div>
          <div className="p-3 bg-secondary/20 rounded-xl text-center">
            <p className="text-xl font-bold text-secondary">78.19</p>
            <p className="text-xs text-gray-400">MAE</p>
          </div>
          <div className="p-3 bg-accent/20 rounded-xl text-center">
            <p className="text-xl font-bold text-accent">141.89</p>
            <p className="text-xs text-gray-400">RMSE</p>
          </div>
          <div className="p-3 bg-primary/20 rounded-xl text-center">
            <p className="text-xl font-bold text-primary">5000</p>
            <p className="text-xs text-gray-400">Records</p>
          </div>
        </div>
      </section>

      <section className="glass-card">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Database size={24} className="text-accent" />
          Dataset
        </h2>
        <p className="text-gray-300 mb-4">
          5,000 synthetic e-commerce records with features: Product Category, Quantity, 
          Price, Discount, Region, Sales, Profit, Shipping Cost, and Date.
        </p>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="p-3 bg-white/5 rounded-xl">
            <p className="font-medium">10 Categories</p>
            <p className="text-gray-400 text-xs">Electronics, Clothing, etc.</p>
          </div>
          <div className="p-3 bg-white/5 rounded-xl">
            <p className="font-medium">5 Regions</p>
            <p className="text-gray-400 text-xs">North, South, East, West, Central</p>
          </div>
          <div className="p-3 bg-white/5 rounded-xl">
            <p className="font-medium">3 Years</p>
            <p className="text-gray-400 text-xs">2022-2024 data</p>
          </div>
        </div>
      </section>

      <section className="glass-card">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Code size={24} className="text-primary" />
          Technologies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h3 className="font-medium mb-2 text-primary">Frontend</h3>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>React JS</li>
              <li>Tailwind CSS</li>
              <li>Recharts</li>
              <li>Axios</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium mb-2 text-secondary">Backend</h3>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>Flask (Python)</li>
              <li>Flask-CORS</li>
              <li>REST API</li>
              <li>PyMongo</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium mb-2 text-accent">ML & Database</h3>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>Scikit-learn</li>
              <li>Gradient Boosting</li>
              <li>MongoDB Atlas</li>
              <li>Joblib</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
