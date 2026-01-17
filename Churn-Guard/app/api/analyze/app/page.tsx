'use client';

import { useEffect, useState } from 'react';

interface Customer {
  customerId: string;
  customerEmail: string;
  riskScore: number;
  signals: Array<{
    type: string;
    severity: 'low' | 'medium' | 'high';
    description: string;
  }>;
  recommendation: string;
}

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/analyze')
      .then(res => res.json())
      .then(d => {
        if (d.error) setError(d.error);
        else setData(d);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-2xl text-gray-700">🔍 Analyzing customer data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-2xl mx-auto bg-red-50 border-2 border-red-300 rounded-lg p-6">
          <h2 className="text-xl font-bold text-red-800 mb-2">⚠️ Configuration Error</h2>
          <p className="text-red-700">{error}</p>
          <p className="text-sm text-red-600 mt-4">
            Add your Stripe secret key in the Secrets tab (🔒 icon in left sidebar)
          </p>
        </div>
      </div>
    );
  }

  const getRiskColor = (score: number) => {
    if (score > 60) return 'bg-red-50 border-red-400 text-red-900';
    if (score > 30) return 'bg-yellow-50 border-yellow-400 text-yellow-900';
    return 'bg-green-50 border-green-400 text-green-900';
  };

  const getRiskBadge = (score: number) => {
    if (score > 60) return '🔴 High Risk';
    if (score > 30) return '🟡 Medium Risk';
    return '🟢 Low Risk';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                🛡️ ChurnGuard Dashboard
              </h1>
              <p className="text-gray-600">
                AI-powered customer retention insights
              </p>
            </div>
            <a 
              href="/settings"
              className="bg-white px-4 py-2 rounded-lg border-2 border-gray-300 hover:border-indigo-500 transition font-medium"
            >
              ⚙️ Settings
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-blue-200">
            <div className="text-sm text-gray-600 mb-1">Total Customers</div>
            <div className="text-4xl font-bold text-blue-600">{data?.total || 0}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-red-200">
            <div className="text-sm text-gray-600 mb-1">At Risk</div>
            <div className="text-4xl font-bold text-red-600">{data?.atRisk || 0}</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-green-200">
            <div className="text-sm text-gray-600 mb-1">Healthy</div>
            <div className="text-4xl font-bold text-green-600">
              {(data?.total || 0) - (data?.atRisk || 0)}
            </div>
          </div>
        </div>

        {/* Customer List */}
        <div className="space-y-4">
          {data?.customers?.map((customer: Customer) => (
            <div 
              key={customer.customerId}
              className={`bg-white rounded-xl shadow-lg p-6 border-2 ${getRiskColor(customer.riskScore)}`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="font-bold text-xl mb-1">{customer.customerEmail}</div>
                  <div className="text-sm text-gray-500 font-mono">{customer.customerId}</div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold mb-1">{customer.riskScore}</div>
                  <div className="text-sm font-semibold">{getRiskBadge(customer.riskScore)}</div>
                </div>
              </div>

              <div className="mb-4">
                <div className="font-semibold text-sm text-gray-700 mb-2">Risk Signals:</div>
                <div className="space-y-2">
                  {customer.signals.map((signal, idx) => (
                    <div key={idx} className="flex items-start text-sm">
                      <span className="mr-2 mt-0.5">
                        {signal.severity === 'high' ? '🔴' : 
                         signal.severity === 'medium' ? '🟡' : '🟢'}
                      </span>
                      <span>{signal.description}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-indigo-50 border-2 border-indigo-200 rounded-lg p-4">
                <div className="font-semibold text-indigo-900 text-sm mb-1">
                  Recommended Action:
                </div>
                <div className="text-indigo-700">{customer.recommendation}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}