import React, { useState, useEffect } from 'react';
import { getAnalytics, getTopProducts } from '../services/api';
import { 
  DollarSign, 
  TrendingUp, 
  ShoppingCart, 
  Package,
  Loader2
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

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

  const monthlyTrends = analytics?.monthly_trends || [];
  const categorySales = analytics?.category_sales || {};
  const regionSales = analytics?.region_sales || {};

  const categoryData = Object.entries(categorySales).map(([name, value]) => ({
    name,
    value
  }));

  const regionData = Object.entries(regionSales).map(([name, value]) => ({
    name,
    value
  }));

  const COLORS = ['#6366f1', '#8b5cf6', '#22d3ee', '#10b981', '#f59e0b'];

  const kpiCards = [
    {
      title: 'Total Sales',
      value: `$${analytics?.total_sales?.toLocaleString() || '0'}`,
      icon: DollarSign,
      color: 'from-primary to-secondary',
      change: '+12.5%'
    },
    {
      title: 'Total Profit',
      value: `$${analytics?.total_profit?.toLocaleString() || '0'}`,
      icon: TrendingUp,
      color: 'from-secondary to-accent',
      change: '+8.3%'
    },
    {
      title: 'Total Orders',
      value: analytics?.total_orders?.toLocaleString() || '0',
      icon: ShoppingCart,
      color: 'from-accent to-primary',
      change: '+15.2%'
    },
    {
      title: 'Avg Order Value',
      value: `$${analytics?.average_order_value?.toLocaleString() || '0'}`,
      icon: Package,
      color: 'from-primary to-accent',
      change: '+5.7%'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">Overview of your e-commerce performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className="kpi-card">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${kpi.color} rounded-xl flex items-center justify-center`}>
                  <Icon size={24} className="text-white" />
                </div>
                <span className="text-green-400 text-sm font-semibold">{kpi.change}</span>
              </div>
              <h3 className="text-gray-400 text-sm mb-1">{kpi.title}</h3>
              <p className="text-2xl font-bold">{kpi.value}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <div className="chart-container">
          <h3 className="text-xl font-semibold mb-4">Monthly Sales Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="sales" 
                stroke="#6366f1" 
                strokeWidth={2}
                dot={{ fill: '#6366f1' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Sales */}
        <div className="chart-container">
          <h3 className="text-xl font-semibold mb-4">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Region Sales */}
        <div className="chart-container">
          <h3 className="text-xl font-semibold mb-4">Sales by Region</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={regionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {regionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products */}
        <div className="chart-container">
          <h3 className="text-xl font-semibold mb-4">Top Performing Categories</h3>
          <div className="space-y-4">
            {topProducts.slice(0, 5).map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${COLORS[index % COLORS.length].replace('#', 'from-')} flex items-center justify-center text-sm font-bold`}>
                    {index + 1}
                  </div>
                  <span className="font-medium">{product.product}</span>
                </div>
                <div className="text-right">
                  <p className="font-semibold">${product.sales?.toLocaleString() || '0'}</p>
                  <p className="text-xs text-gray-400">{product.orders || 0} orders</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
