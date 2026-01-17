import { useState } from "react";
import { useCustomers } from "@/hooks/use-customers";
import { Layout } from "@/components/Layout";
import { RiskBadge } from "@/components/RiskBadge";
import { Link } from "wouter";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";

export default function CustomerList() {
  const [sortField, setSortField] = useState<'riskScore' | 'lastAnalyzed'>('riskScore');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [searchTerm, setSearchTerm] = useState("");
  
  const { data: customers = [], isLoading } = useCustomers(sortField, sortOrder);

  const handleSort = (field: 'riskScore' | 'lastAnalyzed') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const filteredCustomers = customers.filter(c => 
    c.email?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl text-slate-900">All Customers</h1>
        <p className="text-slate-500 mt-1">Manage and monitor customer churn risk.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
            />
          </div>
          <div className="text-sm text-slate-500">
            Showing {filteredCustomers.length} customers
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase font-semibold tracking-wider text-left">
              <tr>
                <th className="px-6 py-4">Customer Info</th>
                <th className="px-6 py-4">Stripe ID</th>
                <th 
                  className="px-6 py-4 cursor-pointer hover:bg-slate-100 transition-colors select-none"
                  onClick={() => handleSort('riskScore')}
                >
                  <div className="flex items-center gap-2">
                    Risk Score
                    {sortField === 'riskScore' && (
                      sortOrder === 'desc' ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />
                    )}
                  </div>
                </th>
                <th 
                  className="px-6 py-4 cursor-pointer hover:bg-slate-100 transition-colors select-none"
                  onClick={() => handleSort('lastAnalyzed')}
                >
                   <div className="flex items-center gap-2">
                    Last Analyzed
                    {sortField === 'lastAnalyzed' && (
                      sortOrder === 'desc' ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />
                    )}
                  </div>
                </th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4"><div className="h-10 w-32 bg-slate-100 rounded animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-4 w-24 bg-slate-100 rounded animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-6 w-16 bg-slate-100 rounded animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-4 w-24 bg-slate-100 rounded animate-pulse" /></td>
                    <td className="px-6 py-4"><div className="h-8 w-20 bg-slate-100 rounded animate-pulse ml-auto" /></td>
                  </tr>
                ))
              ) : filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                    No customers found matching your search.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((customer) => (
                  <motion.tr 
                    key={customer.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="group hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-semibold text-slate-900">{customer.name || 'Unknown Name'}</div>
                        <div className="text-xs text-slate-500">{customer.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-xs font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">
                        {customer.stripeCustomerId}
                      </code>
                    </td>
                    <td className="px-6 py-4">
                      <RiskBadge level={customer.churnProbability} score={customer.riskScore || 0} />
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {customer.lastAnalyzed ? new Date(customer.lastAnalyzed).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/customers/${customer.id}`}>
                        <button className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-primary hover:border-primary/30 transition-all shadow-sm">
                          View Details
                        </button>
                      </Link>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
