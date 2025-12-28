import AdminLayout from '../../components/admin/AdminLayout';
import { BarChart3 } from 'lucide-react';

export default function AnalyticsDashboard() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Analytics</h1>
          <p className="text-slate-600 mt-2">View website traffic and user behavior</p>
        </div>

        <div className="bg-white rounded-xl p-12 text-center shadow-sm">
          <BarChart3 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Analytics Dashboard</h3>
          <p className="text-slate-600 mb-6">
            Track visitor behavior, page views, popular pages, conversion rates, and more.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left max-w-2xl mx-auto">
            <h4 className="font-semibold text-blue-900 mb-2">Analytics features:</h4>
            <ul className="list-disc list-inside text-blue-800 space-y-1 text-sm">
              <li>Real-time visitor tracking</li>
              <li>Page view statistics and trends</li>
              <li>Most popular pages and services</li>
              <li>Conversion funnel analysis</li>
              <li>Traffic sources (organic, direct, referral)</li>
              <li>User journey mapping</li>
              <li>Offerte conversion rates</li>
              <li>Export reports to PDF/Excel</li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-medium text-slate-600 mb-2">Total Visitors (Mock)</h3>
            <p className="text-3xl font-bold text-slate-900">1,234</p>
            <p className="text-sm text-green-600 mt-2">+12% from last month</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-medium text-slate-600 mb-2">Page Views (Mock)</h3>
            <p className="text-3xl font-bold text-slate-900">5,678</p>
            <p className="text-sm text-green-600 mt-2">+8% from last month</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-sm font-medium text-slate-600 mb-2">Avg. Session (Mock)</h3>
            <p className="text-3xl font-bold text-slate-900">3:24</p>
            <p className="text-sm text-slate-600 mt-2">minutes</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
