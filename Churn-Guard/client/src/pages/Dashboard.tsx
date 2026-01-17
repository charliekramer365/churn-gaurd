import { useCustomers, useAnalyzeCustomers } from "@/hooks/use-customers";
import { Layout } from "@/components/Layout";
import { StatCard } from "@/components/StatCard";
import { RiskBadge } from "@/components/RiskBadge";
import { Users, AlertTriangle, Activity, RefreshCw } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

const COLORS = {
  Low: 'hsl(151, 55%, 41%)',     // Emerald
  Medium: 'hsl(32, 95%, 44%)',   // Orange
  High: 'hsl(0, 72%, 51%)'       // Red
};

export default function Dashboard() {
  const { data: customers = [], isLoading } = useCustomers();
  const analyzeMutation = useAnalyzeCustomers();
  const { toast } = useToast();

  const handleAnalyze = () => {
    analyzeMutation.mutate(undefined, {
      onSuccess: (data) => {
        toast({
          title: "Analysis Complete",
          description: data.message,
        });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to analyze customer data.",
          variant: "destructive",
        });
      }
    });
  };

  // Metrics Calculation
  const totalCustomers = customers.length;
  const highRiskCustomers = customers.filter(c => c.churnProbability === 'high').length;
  const mediumRiskCustomers = customers.filter(c => c.churnProbability === 'medium').length;
  const lowRiskCustomers = customers.filter(c => c.churnProbability === 'low').length;
  
  const avgRiskScore = totalCustomers > 0 
    ? Math.round(customers.reduce((acc, c) => acc + (c.riskScore || 0), 0) / totalCustomers) 
    : 0;

  const chartData = [
    { name: 'Low Risk', value: lowRiskCustomers },
    { name: 'Medium Risk', value: mediumRiskCustomers },
    { name: 'High Risk', value: highRiskCustomers },
  ].filter(d => d.value > 0);

  // Top 5 High Risk
  const topHighRisk = [...customers]
    .sort((a, b) => (b.riskScore || 0) - (a.riskScore || 0))
    .slice(0, 5);

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Overview of your customer retention health.</p>
        </div>
        
        <button
          onClick={handleAnalyze}
          disabled={analyzeMutation.isPending}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white font-medium rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${analyzeMutation.isPending ? 'animate-spin' : ''}`} />
          {analyzeMutation.isPending ? "Analyzing..." : "Analyze Stripe Data"}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Customers"
          value={totalCustomers}
          icon={<Users className="w-5 h-5" />}
        />
        <StatCard
          title="High Risk Customers"
          value={highRiskCustomers}
          trend={`${((highRiskCustomers / (totalCustomers || 1)) * 100).toFixed(1)}%`}
          trendUp={false}
          icon={<AlertTriangle className="w-5 h-5" />}
        />
        <StatCard
          title="Avg. Risk Score"
          value={avgRiskScore}
          icon={<Activity className="w-5 h-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Distribution Chart */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-display font-bold mb-4">Risk Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.name === 'Low Risk' ? COLORS.Low : entry.name === 'Medium Risk' ? COLORS.Medium : COLORS.High} 
                    />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  itemStyle={{ fontWeight: 600 }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* At Risk Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-display font-bold">Highest Risk Customers</h3>
            <Link href="/customers" className="text-sm text-primary font-medium hover:underline">View All</Link>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase font-semibold tracking-wider text-left">
                <tr>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Risk Level</th>
                  <th className="px-6 py-4">Last Analyzed</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {topHighRisk.map((customer) => (
                  <motion.tr 
                    key={customer.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="group hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-slate-900">{customer.name || 'Unknown'}</div>
                        <div className="text-xs text-slate-500 font-mono">{customer.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <RiskBadge level={customer.churnProbability} score={customer.riskScore || 0} />
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {customer.lastAnalyzed ? new Date(customer.lastAnalyzed).toLocaleDateString() : 'Never'}
                    </td>
                    <td className="px-6 py-4">
                      <Link href={`/customers/${customer.id}`}>
                        <button className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">
                          Details
                        </button>
                      </Link>
                    </td>
                  </motion.tr>
                ))}
                {topHighRisk.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                      No high risk customers found. Good job!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}
