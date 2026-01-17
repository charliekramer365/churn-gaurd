import { useCustomer } from "@/hooks/use-customers";
import { Layout } from "@/components/Layout";
import { RiskBadge } from "@/components/RiskBadge";
import { useRoute, Link } from "wouter";
import { ArrowLeft, AlertCircle, Lightbulb, TrendingDown, Activity, Mail, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function CustomerDetail() {
  const [, params] = useRoute("/customers/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: customer, isLoading, error } = useCustomer(id);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  if (error || !customer) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center h-[calc(100vh-4rem)] text-center">
          <div className="bg-rose-50 p-4 rounded-full mb-4">
            <AlertCircle className="w-8 h-8 text-rose-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Customer Not Found</h2>
          <p className="text-slate-500 mt-2 mb-6">The customer you requested doesn't exist or there was an error.</p>
          <Link href="/customers">
            <button className="px-6 py-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-700 font-medium">
              Back to List
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  // Parse JSON fields safely
  const signals = Array.isArray(customer.signals) ? customer.signals as string[] : [];
  const recommendations = Array.isArray(customer.recommendations) ? customer.recommendations as string[] : [];

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <Link href="/customers" className="inline-flex items-center text-sm text-slate-500 hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to Customers
        </Link>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-8">
          <div className="p-8 border-b border-slate-100 bg-gradient-to-r from-white to-slate-50/50">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-2xl font-bold text-slate-400">
                  {customer.name?.charAt(0) || '?'}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">{customer.name}</h1>
                  <div className="flex items-center gap-3 mt-1 text-slate-500 text-sm">
                    <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {customer.email}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className="font-mono bg-slate-100 px-1.5 rounded text-xs py-0.5">{customer.stripeCustomerId}</span>
                  </div>
                </div>
              </div>
              <RiskBadge level={customer.churnProbability} score={customer.riskScore || 0} className="px-4 py-1.5 text-sm" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="p-6">
              <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Analysis Date</div>
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Calendar className="w-4 h-4 text-slate-400" />
                {customer.lastAnalyzed ? new Date(customer.lastAnalyzed).toLocaleString() : 'N/A'}
              </div>
            </div>
             <div className="p-6">
              <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Risk Score</div>
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <Activity className="w-4 h-4 text-slate-400" />
                {customer.riskScore} / 100
              </div>
            </div>
             <div className="p-6">
              <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Status</div>
              <div className="flex items-center gap-2 text-slate-900 font-medium">
                <div className={`w-2 h-2 rounded-full ${customer.churnProbability === 'high' ? 'bg-rose-500' : 'bg-emerald-500'}`}></div>
                Active Subscription
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Risk Signals */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-rose-50 rounded-lg">
                <TrendingDown className="w-5 h-5 text-rose-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Risk Signals</h3>
            </div>
            
            {signals.length > 0 ? (
              <ul className="space-y-4">
                {signals.map((signal, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm font-medium">{signal}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8 text-slate-500 text-sm bg-slate-50 rounded-xl border border-dashed border-slate-200">
                No negative signals detected.
              </div>
            )}
          </motion.div>

          {/* Recommendations */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-emerald-50 rounded-lg">
                <Lightbulb className="w-5 h-5 text-emerald-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Recommendations</h3>
            </div>

            {recommendations.length > 0 ? (
              <ul className="space-y-4">
                {recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50/50 border border-emerald-100">
                     <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold text-emerald-600">
                       {idx + 1}
                     </div>
                    <span className="text-slate-700 text-sm font-medium">{rec}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8 text-slate-500 text-sm bg-slate-50 rounded-xl border border-dashed border-slate-200">
                No specific recommendations at this time.
              </div>
            )}
            
            <div className="mt-8 pt-6 border-t border-slate-100 flex gap-3">
               <button className="flex-1 px-4 py-2.5 text-sm font-medium bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 text-slate-700 transition-colors">
                 Log Activity
               </button>
               <button className="flex-1 px-4 py-2.5 text-sm font-medium bg-primary text-white rounded-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:bg-primary/90 transition-all">
                 Contact Customer
               </button>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
