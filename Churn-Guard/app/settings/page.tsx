'use client';

import { useState } from 'react';

export default function Settings() {
  const [highRiskThreshold, setHighRiskThreshold] = useState(60);
  const [mediumRiskThreshold, setMediumRiskThreshold] = useState(30);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // In a real app, this would save to a database
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-3xl mx-auto">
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

        <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
          {/* Risk Thresholds */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Risk Score Thresholds</h2>
            <p className="text-gray-600 mb-6">
              Customize what constitutes high, medium, and low risk scores
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  High Risk Threshold
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="50"
                    max="80"
                    value={highRiskThreshold}
                    onChange={(e) => setHighRiskThreshold(Number(e.target.value))}
                    className="flex-1"
                  />
                  <span className="text-2xl font-bold text-red-600 w-16 text-center">
                    {highRiskThreshold}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Customers with scores above {highRiskThreshold} are marked as high risk
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Medium Risk Threshold
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="20"
                    max="50"
                    value={mediumRiskThreshold}
                    onChange={(e) => setMediumRiskThreshold(Number(e.target.value))}
                    className="flex-1"
                  />
                  <span className="text-2xl font-bold text-yellow-600 w-16 text-center">
                    {mediumRiskThreshold}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Customers with scores above {mediumRiskThreshold} are marked as medium risk
                </p>
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section className="border-t pt-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Notifications</h2>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h3 className="font-medium text-gray-900">Email Notifications</h3>
                <p className="text-sm text-gray-600">
                  Receive daily emails about high-risk customers
                </p>
              </div>
              <button
                onClick={() => setEmailNotifications(!emailNotifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  emailNotifications ? 'bg-indigo-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    emailNotifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Analysis Settings */}
          <section className="border-t pt-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Analysis Settings</h2>

            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-1">Dormancy Period</h3>
                <p className="text-sm text-blue-700">
                  Currently set to 60 days - customers with no activity for 60+ days are flagged
                </p>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-1">Card Expiration Warning</h3>
                <p className="text-sm text-blue-700">
                  Currently set to 2 months - cards expiring within 2 months trigger alerts
                </p>
              </div>
            </div>
          </section>

          {/* Save Button */}
          <div className="border-t pt-8">
            <button
              onClick={handleSave}
              className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Save Settings
            </button>

            {saved && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                <p className="text-green-800 font-medium">✓ Settings saved successfully!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}