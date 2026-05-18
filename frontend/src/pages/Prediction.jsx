import React, { useState } from 'react';
import { predictSales, scrapeProductUrl } from '../services/api';
import { 
  TrendingUp, 
  DollarSign, 
  Calculator,
  Loader2,
  CheckCircle,
  Link as LinkIcon
} from 'lucide-react';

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
  
  const [productUrl, setProductUrl] = useState('');
  const [scraping, setScraping] = useState(false);
  const [scrapedTitle, setScrapedTitle] = useState('');

  const categories = [
    'Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books',
    'Beauty', 'Toys', 'Automotive', 'Food', 'Furniture'
  ];

  const regions = ['North', 'South', 'East', 'West', 'Central'];

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' || name === 'price' || name === 'discount' || name === 'month' || name === 'shipping_cost'
        ? parseFloat(value) || 0
        : value
    }));
  };

  const handleScrape = async () => {
    if (!productUrl) {
      setError('Please enter a valid product URL');
      return;
    }
    
    setScraping(true);
    setError('');
    setScrapedTitle('');
    
    try {
      const response = await scrapeProductUrl(productUrl);
      if (response.success && response.data) {
        const { title, price, category } = response.data;
        setScrapedTitle(title);
        
        // Auto-fill form
        setFormData(prev => ({
          ...prev,
          price: price,
          product_category: category
        }));
      } else {
        setError('Could not extract details. Please enter manually.');
      }
    } catch (err) {
      setError('Failed to fetch URL. The website might be blocking scrapers. Please enter details manually.');
      console.error('Scraping error:', err);
    } finally {
      setScraping(false);
    }
  };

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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Sales Prediction</h1>
        <p className="text-gray-400">Enter product details to predict sales and profit</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="glass-card space-y-8">
          {/* URL Scraper Section */}
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-secondary">
              <LinkIcon size={24} />
              Predict by Product URL
            </h2>
            <div className="flex gap-3">
              <input
                type="url"
                placeholder="https://example-store.com/product/..."
                value={productUrl}
                onChange={(e) => setProductUrl(e.target.value)}
                className="input-field flex-1"
                disabled={scraping || loading}
              />
              <button
                type="button"
                onClick={handleScrape}
                disabled={scraping || loading || !productUrl}
                className="btn-secondary whitespace-nowrap flex items-center gap-2"
              >
                {scraping ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Extracting...
                  </>
                ) : (
                  'Extract Details'
                )}
              </button>
            </div>
            {scrapedTitle && (
              <p className="mt-3 text-sm text-green-400 bg-green-400/10 p-2 rounded border border-green-400/20">
                <strong>Extracted:</strong> {scrapedTitle}
              </p>
            )}
          </div>

          {/* Divider */}
          <div className="h-px bg-white/10 w-full"></div>

          <div>
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Calculator size={24} className="text-primary" />
              Manual Product Details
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

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Discount (%)</label>
                <input
                  type="number"
                  name="discount"
                  value={formData.discount}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  step="0.1"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Shipping Cost ($)</label>
                <input
                  type="number"
                  name="shipping_cost"
                  value={formData.shipping_cost}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  className="input-field"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Region</label>
                <select
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  {regions.map(reg => (
                    <option key={reg} value={reg}>{reg}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Month</label>
                <select
                  name="month"
                  value={formData.month}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  {months.map((month, index) => (
                    <option key={month} value={index + 1}>{month}</option>
                  ))}
                </select>
              </div>
            </div>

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

            {error && (
              <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300 text-sm">
                {error}
              </div>
            )}
          </form>
          </div>
        </div>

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

                  <div className="p-6 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-xl border border-secondary/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300">Predicted Profit</span>
                      <TrendingUp size={20} className="text-secondary" />
                    </div>
                    <p className="text-4xl font-bold text-secondary">
                      ${prediction.predicted_profit.toLocaleString()}
                    </p>
                  </div>

                  <div className="p-4 bg-white/5 rounded-xl">
                    <h3 className="text-sm font-medium text-gray-400 mb-3">Input Summary</h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-gray-500">Category:</span>
                        <span className="ml-2 text-white">{prediction.input_data.product_category}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Quantity:</span>
                        <span className="ml-2 text-white">{prediction.input_data.quantity}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Price:</span>
                        <span className="ml-2 text-white">${prediction.input_data.price}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Region:</span>
                        <span className="ml-2 text-white">{prediction.input_data.region}</span>
                      </div>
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
      </div>
    </div>
  );
};

export default Prediction;
