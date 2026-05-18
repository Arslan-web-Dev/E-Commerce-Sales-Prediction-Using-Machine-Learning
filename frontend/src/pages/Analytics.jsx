import React, { useState, useEffect } from 'react';
import { getAnalytics } from '../services/api';
import { 
  BarChart3, 
  TrendingUp, 
  Users,
  Target,
  Loader2
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const analyticsData = await getAnalytics();
      setAnalytics(analyticsData.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      setError('Failed to load analytics data. Please try again later.');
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

  // Generate forecast data (simulated)
  const forecastData = monthlyTrends.map((item, index) => ({
    month: item.month,
    actual: item.sales,
    forecast: item.sales * (1 + (Math.random() * 0.2 - 0.1))
  }));

  const categoryData = Object.entries(categorySales).map(([name, value]) => ({
    name,
    value,
    growth: (Math.random() * 30 - 10).toFixed(1)
  }));

  const regionData = Object.entries(regionSales).map(([name, value]) => ({
    name,
    value,
    orders: Math.floor(value / 200)
  }));

  const insights = [
    {
      icon: TrendingUp,
      title: 'Revenue Growth',
      value: '+23.5%',
      description: 'Compared to last quarter',
      positive: true
    },
    {
      icon: Users,
      title: 'Customer Retention',
      value: '78.2%',
      description: 'Above industry average',
      positive: true
    },
    {
      icon: Target,
      title: 'Conversion Rate',
      value: '3.8%',
      description: 'Slight decrease from last month',
      positive: false
    },
    {
      icon: BarChart3,
      title: 'Average Order Value',
      value: '$248',
      description: '+12% from last year',
      positive: true
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Analytics</h1>
        <p className="text-gray-400">Deep insights into your e-commerce performance</p>
      </div>

      {/* Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div key={index} className="kpi-card">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  insight.positive ? 'bg-green-500/20' : 'bg-red-500/20'
                }`}>
                  <Icon size={24} className={insight.positive ? 'text-green-400' : 'text-red-400'} />
                </div>
                <span className={`text-sm font-semibold ${
                  insight.positive ? 'text-green-400' : 'text-red-400'
                }`}>
                  {insight.value}
                </span>
              </div>
              <h3 className="text-gray-400 text-sm mb-1">{insight.title}</h3>
              <p className="text-xs text-gray-500">{insight.description}</p>
            </div>
          );
        })}
      </div>

      {/* Sales Forecast */}
      <div className="chart-container">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <TrendingUp size={24} className="text-primary" />
          Sales Forecast vs Actual
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={forecastData}>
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
            <Area 
              type="monotone" 
              dataKey="actual" 
              stackId="1" 
              stroke="#6366f1" 
              fill="#6366f1" 
              fillOpacity={0.6}
              name="Actual Sales"
            />
            <Area 
              type="monotone" 
              dataKey="forecast" 
              stackId="2" 
              stroke="#22d3ee" 
              fill="#22d3ee" 
              fillOpacity={0.6}
              name="Forecast"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Performance */}
        <div className="chart-container">
          <h3 className="text-xl font-semibold mb-4">Category Performance</h3>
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
              <Legend />
              <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Sales" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Regional Analysis */}
        <div className="chart-container">
          <h3 className="text-xl font-semibold mb-4">Regional Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={regionData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis type="number" stroke="#9ca3af" />
              <YAxis dataKey="name" type="category" stroke="#9ca3af" width={60} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="value" fill="#22d3ee" radius={[0, 8, 8, 0]} name="Sales" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Customer Behavior Insights */}
      <div className="glass-card">
        <h3 className="text-xl font-semibold mb-6">Customer Behavior Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-white/5 rounded-xl">
            <h4 className="text-sm text-gray-400 mb-2">Peak Shopping Hours</h4>
            <p className="text-2xl font-bold text-primary">2 PM - 6 PM</p>
            <p className="text-xs text-gray-500 mt-1">Highest conversion rate</p>
          </div>
          
          <div className="p-4 bg-white/5 rounded-xl">
            <h4 className="text-sm text-gray-400 mb-2">Avg Session Duration</h4>
            <p className="text-2xl font-bold text-secondary">4m 32s</p>
            <p className="text-xs text-gray-500 mt-1">+15% from last month</p>
          </div>
          
          <div className="p-4 bg-white/5 rounded-xl">
            <h4 className="text-sm text-gray-400 mb-2">Return Customer Rate</h4>
            <p className="text-2xl font-bold text-accent">34.7%</p>
            <p className="text-xs text-gray-500 mt-1">Healthy retention</p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl border border-primary/20">
          <h4 className="font-semibold mb-2">Key Insight</h4>
          <p className="text-sm text-gray-300">
            Electronics category shows the highest growth potential (+18.5%) while maintaining 
            strong profit margins. Consider increasing inventory and marketing efforts in this segment.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
