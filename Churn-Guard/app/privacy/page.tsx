export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-sm text-gray-600 mb-8">Last updated: January 17, 2026</p>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">1. Information We Collect</h2>
          <p className="text-gray-700 mb-3">
            ChurnGuard accesses your Stripe account data solely to analyze customer churn risk. 
            We collect and process:
          </p>
          <ul className="list-disc ml-6 text-gray-700 space-y-2">
            <li>Customer information (email addresses, customer IDs)</li>
            <li>Subscription status and history</li>
            <li>Payment attempt history</li>
            <li>Payment method expiration dates</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">2. How We Use Your Information</h2>
          <p className="text-gray-700">
            We use this data exclusively to calculate churn risk scores and provide retention 
            recommendations. Your data is never shared with third parties, sold, or used for 
            any purpose other than providing the ChurnGuard service.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">3. Data Storage and Security</h2>
          <p className="text-gray-700">
            All data is accessed in real-time from your Stripe account via secure API connections. 
            We use industry-standard encryption and security practices. Your Stripe API keys are 
            stored securely and never logged or exposed.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">4. Data Retention</h2>
          <p className="text-gray-700">
            ChurnGuard does not permanently store your customer data. Analysis is performed 
            on-demand and results are displayed temporarily in your dashboard session.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">5. Your Rights</h2>
          <p className="text-gray-700">
            You can disconnect ChurnGuard from your Stripe account at any time through your 
            Stripe Dashboard. Upon disconnection, ChurnGuard will immediately lose access to 
            your data.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">6. Contact Us</h2>
          <p className="text-gray-700">
            For questions about this Privacy Policy, contact us at: privacy@churnguard.app
          </p>
        </section>
      </div>
    </div>
  );
}