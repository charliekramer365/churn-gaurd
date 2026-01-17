export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
        <p className="text-sm text-gray-600 mb-8">Last updated: January 17, 2026</p>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
          <p className="text-gray-700">
            By installing and using ChurnGuard, you agree to these Terms of Service. If you 
            do not agree to these terms, do not use the application.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">2. Description of Service</h2>
          <p className="text-gray-700">
            ChurnGuard is a Stripe application that analyzes customer data to predict churn 
            risk and provide retention recommendations. The service is provided "as is" and 
            is currently free during the beta period.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">3. Pricing</h2>
          <p className="text-gray-700 font-semibold">
            ChurnGuard is currently FREE during the beta period.
          </p>
          <p className="text-gray-700 mt-2">
            We will provide advance notice before introducing any pricing changes. You may 
            discontinue use at any time without penalty.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">4. User Responsibilities</h2>
          <p className="text-gray-700 mb-3">You agree to:</p>
          <ul className="list-disc ml-6 text-gray-700 space-y-2">
            <li>Provide accurate information</li>
            <li>Maintain the security of your Stripe account credentials</li>
            <li>Use the service in compliance with all applicable laws</li>
            <li>Not attempt to reverse engineer or misuse the application</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">5. Limitation of Liability</h2>
          <p className="text-gray-700">
            ChurnGuard provides predictions and recommendations based on data analysis. We do 
            not guarantee specific results or outcomes. You are responsible for all business 
            decisions made based on ChurnGuard insights.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">6. Data Usage</h2>
          <p className="text-gray-700">
            ChurnGuard accesses your Stripe data with read-only permissions. We analyze this 
            data to provide churn predictions. See our Privacy Policy for detailed information 
            about data handling.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">7. Termination</h2>
          <p className="text-gray-700">
            You may disconnect ChurnGuard at any time through your Stripe Dashboard. Upon 
            disconnection, we will immediately cease accessing your data.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">8. Changes to Terms</h2>
          <p className="text-gray-700">
            We may update these terms from time to time. Continued use of the service after 
            changes constitutes acceptance of the updated terms.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-3">9. Contact Information</h2>
          <p className="text-gray-700">
            For questions about these Terms of Service, contact: support@churnguard.app
          </p>
        </section>
      </div>
    </div>
  );
}