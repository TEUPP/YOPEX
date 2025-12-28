import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import AdminLayout from '../../components/admin/AdminLayout';
import { FileSpreadsheet, Briefcase, Eye, TrendingUp } from 'lucide-react';

interface Stats {
  totalOffertes: number;
  pendingOffertes: number;
  totalVacancies: number;
  publishedVacancies: number;
  totalPageViews: number;
  totalVisitors: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalOffertes: 0,
    pendingOffertes: 0,
    totalVacancies: 0,
    publishedVacancies: 0,
    totalPageViews: 0,
    totalVisitors: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const [offertes, pendingOffertes, vacancies, publishedVacancies, analytics] = await Promise.all([
        supabase.from('offerte_aanvragen').select('id', { count: 'exact', head: true }),
        supabase.from('offerte_aanvragen').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('vacancies').select('id', { count: 'exact', head: true }),
        supabase.from('vacancies').select('id', { count: 'exact', head: true }).eq('published', true),
        supabase.from('analytics_events').select('id, session_id', { count: 'exact' }),
      ]);

      const uniqueSessions = new Set(analytics.data?.map(e => e.session_id) || []);

      setStats({
        totalOffertes: offertes.count || 0,
        pendingOffertes: pendingOffertes.count || 0,
        totalVacancies: vacancies.count || 0,
        publishedVacancies: publishedVacancies.count || 0,
        totalPageViews: analytics.count || 0,
        totalVisitors: uniqueSessions.size,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  }

  const statCards = [
    {
      name: 'Offerte Aanvragen',
      value: stats.totalOffertes,
      subtitle: `${stats.pendingOffertes} pending`,
      icon: FileSpreadsheet,
      color: 'blue',
    },
    {
      name: 'Vacatures',
      value: stats.totalVacancies,
      subtitle: `${stats.publishedVacancies} published`,
      icon: Briefcase,
      color: 'green',
    },
    {
      name: 'Page Views',
      value: stats.totalPageViews,
      subtitle: 'Total page views',
      icon: Eye,
      color: 'purple',
    },
    {
      name: 'Visitors',
      value: stats.totalVisitors,
      subtitle: 'Unique visitors',
      icon: TrendingUp,
      color: 'orange',
    },
  ];

  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    orange: 'bg-orange-100 text-orange-600',
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-2">Welcome to the YOPEX admin panel</p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm animate-pulse">
                <div className="h-12 w-12 bg-slate-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-slate-200 rounded w-2/3 mb-2"></div>
                <div className="h-8 bg-slate-200 rounded w-1/2 mb-2"></div>
                <div className="h-3 bg-slate-200 rounded w-1/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat) => (
              <div key={stat.name} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 ${colorClasses[stat.color as keyof typeof colorClasses]} rounded-lg flex items-center justify-center mb-4`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-medium text-slate-600 mb-1">{stat.name}</h3>
                <p className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.subtitle}</p>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Activity</h2>
            <p className="text-slate-600 text-sm">Activity feed will be displayed here</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <a
                href="/admin/offertes"
                className="block p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
              >
                <h3 className="font-semibold text-green-900">View Offertes</h3>
                <p className="text-sm text-green-700">Manage and respond to quote requests</p>
              </a>
              <a
                href="/admin/vacancies"
                className="block p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
              >
                <h3 className="font-semibold text-purple-900">Post Vacancy</h3>
                <p className="text-sm text-purple-700">Create and manage job listings</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
