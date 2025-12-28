import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';
import {
  ArrowLeft,
  Users,
  Eye,
  MousePointerClick,
  TrendingUp,
  FileText,
  Mail,
  Building2,
  Calendar,
  Activity,
} from 'lucide-react';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface AnalyticsSummary {
  totalVisitors: number;
  totalSessions: number;
  totalPageViews: number;
  totalEvents: number;
  totalLeads: number;
  totalFormAbandonments: number;
  avgSessionDuration: number;
  conversionRate: number;
}

interface Lead {
  id: string;
  email: string;
  company_name: string;
  phone: string;
  lead_score: number;
  status: string;
  created_at: string;
  first_touch_page: string;
  conversion_page: string;
  total_sessions_before_conversion: number;
  total_pageviews_before_conversion: number;
}

interface PageStat {
  page_path: string;
  views: number;
  avg_time: number;
  avg_scroll: number;
}

export default function Analytics() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState<AnalyticsSummary>({
    totalVisitors: 0,
    totalSessions: 0,
    totalPageViews: 0,
    totalEvents: 0,
    totalLeads: 0,
    totalFormAbandonments: 0,
    avgSessionDuration: 0,
    conversionRate: 0,
  });
  const [leads, setLeads] = useState<Lead[]>([]);
  const [topPages, setTopPages] = useState<PageStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'today' | 'week' | 'month' | 'all'>('week');

  useEffect(() => {
    loadAnalytics();
  }, [timeRange]);

  const getDateFilter = () => {
    const now = new Date();
    switch (timeRange) {
      case 'today':
        return new Date(now.setHours(0, 0, 0, 0)).toISOString();
      case 'week':
        return new Date(now.setDate(now.getDate() - 7)).toISOString();
      case 'month':
        return new Date(now.setDate(now.getDate() - 30)).toISOString();
      default:
        return null;
    }
  };

  const loadAnalytics = async () => {
    setLoading(true);
    const dateFilter = getDateFilter();

    try {
      const visitorsQuery = supabase.from('visitors').select('*', { count: 'exact' });
      if (dateFilter) visitorsQuery.gte('first_seen', dateFilter);
      const { count: visitorsCount } = await visitorsQuery;

      const sessionsQuery = supabase.from('sessions').select('*, duration_seconds', { count: 'exact' });
      if (dateFilter) sessionsQuery.gte('started_at', dateFilter);
      const { data: sessionsData, count: sessionsCount } = await sessionsQuery;

      const pageViewsQuery = supabase.from('page_views').select('*', { count: 'exact' });
      if (dateFilter) pageViewsQuery.gte('viewed_at', dateFilter);
      const { count: pageViewsCount } = await pageViewsQuery;

      const eventsQuery = supabase.from('events').select('*', { count: 'exact' });
      if (dateFilter) eventsQuery.gte('occurred_at', dateFilter);
      const { count: eventsCount } = await eventsQuery;

      const leadsQuery = supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });
      if (dateFilter) leadsQuery.gte('created_at', dateFilter);
      const { data: leadsData } = await leadsQuery;

      const abandonmentsQuery = supabase
        .from('form_abandonments')
        .select('*', { count: 'exact' });
      if (dateFilter) abandonmentsQuery.gte('abandoned_at', dateFilter);
      const { count: abandonmentsCount } = await abandonmentsQuery;

      const pageStatsQuery = supabase
        .from('page_views')
        .select('page_path, time_on_page_seconds, scroll_depth_percent');
      if (dateFilter) pageStatsQuery.gte('viewed_at', dateFilter);
      const { data: pageViewsData } = await pageStatsQuery;

      const avgDuration =
        sessionsData && sessionsData.length > 0
          ? sessionsData.reduce((acc, s) => acc + (s.duration_seconds || 0), 0) / sessionsData.length
          : 0;

      const conversionRate =
        visitorsCount && leadsData ? (leadsData.length / visitorsCount) * 100 : 0;

      const pageStats: Record<string, { count: number; totalTime: number; totalScroll: number }> = {};
      pageViewsData?.forEach((pv) => {
        if (!pageStats[pv.page_path]) {
          pageStats[pv.page_path] = { count: 0, totalTime: 0, totalScroll: 0 };
        }
        pageStats[pv.page_path].count++;
        pageStats[pv.page_path].totalTime += pv.time_on_page_seconds || 0;
        pageStats[pv.page_path].totalScroll += pv.scroll_depth_percent || 0;
      });

      const topPagesData = Object.entries(pageStats)
        .map(([page_path, stats]) => ({
          page_path,
          views: stats.count,
          avg_time: Math.round(stats.totalTime / stats.count),
          avg_scroll: Math.round(stats.totalScroll / stats.count),
        }))
        .sort((a, b) => b.views - a.views)
        .slice(0, 10);

      setSummary({
        totalVisitors: visitorsCount || 0,
        totalSessions: sessionsCount || 0,
        totalPageViews: pageViewsCount || 0,
        totalEvents: eventsCount || 0,
        totalLeads: leadsData?.length || 0,
        totalFormAbandonments: abandonmentsCount || 0,
        avgSessionDuration: Math.round(avgDuration),
        conversionRate: Math.round(conversionRate * 100) / 100,
      });

      setLeads(leadsData || []);
      setTopPages(topPagesData);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('nl-NL', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}m ${secs}s`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-12 h-12 text-yopex-gold animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Analytics laden...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <section className="bg-gradient-to-r from-yopex-green to-yopex-green-dark py-8 px-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white hover:text-yopex-gold transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Terug naar home
          </button>
          <div className="flex justify-between items-center">
            <h1 className="text-white text-4xl font-bold">Analytics Dashboard</h1>
            <div className="flex gap-2">
              {(['today', 'week', 'month', 'all'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 rounded-xl font-semibold transition-all ${
                    timeRange === range
                      ? 'bg-white text-sky-600 shadow-md'
                      : 'bg-sky-600/20 text-white hover:bg-sky-600/30'
                  }`}
                >
                  {range === 'today' && 'Vandaag'}
                  {range === 'week' && '7 Dagen'}
                  {range === 'month' && '30 Dagen'}
                  {range === 'all' && 'Alles'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-gray-600 font-semibold">Bezoekers</h3>
                <Users className="w-8 h-8 text-yopex-gold" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{summary.totalVisitors}</p>
              <p className="text-sm text-gray-500 mt-1">Unieke bezoekers</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-gray-600 font-semibold">Sessies</h3>
                <Activity className="w-8 h-8 text-yopex-green" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{summary.totalSessions}</p>
              <p className="text-sm text-gray-500 mt-1">
                Gem. {formatDuration(summary.avgSessionDuration)}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-gray-600 font-semibold">Pageviews</h3>
                <Eye className="w-8 h-8 text-indigo-500" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{summary.totalPageViews}</p>
              <p className="text-sm text-gray-500 mt-1">Totaal aantal pagina's bekeken</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-gray-600 font-semibold">Events</h3>
                <MousePointerClick className="w-8 h-8 text-yopex-green" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{summary.totalEvents}</p>
              <p className="text-sm text-gray-500 mt-1">Clicks, scrolls, forms</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-yopex-green to-yopex-green-dark p-6 rounded-xl shadow-md text-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-white">Leads</h3>
                <Mail className="w-8 h-8" />
              </div>
              <p className="text-4xl font-bold">{summary.totalLeads}</p>
              <p className="text-sm mt-1 text-emerald-100">
                Conversie: {summary.conversionRate}%
              </p>
            </div>

            <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-6 rounded-xl shadow-md text-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-white">Form Abandonments</h3>
                <FileText className="w-8 h-8" />
              </div>
              <p className="text-4xl font-bold">{summary.totalFormAbandonments}</p>
              <p className="text-sm mt-1 text-amber-100">Formulieren niet afgerond</p>
            </div>

            <div className="bg-gradient-to-br from-yopex-green to-yopex-green-dark p-6 rounded-xl shadow-md text-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-white">Conversie Rate</h3>
                <TrendingUp className="w-8 h-8" />
              </div>
              <p className="text-4xl font-bold">{summary.conversionRate}%</p>
              <p className="text-sm mt-1 text-sky-100">Bezoekers die leads worden</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Top Pagina's</h2>
              <div className="space-y-4">
                {topPages.map((page, index) => (
                  <div key={page.page_path} className="border-b border-gray-200 pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-yopex-gold">#{index + 1}</span>
                          <span className="text-gray-800 font-semibold">{page.page_path}</span>
                        </div>
                        <div className="flex gap-4 mt-2 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {page.views} views
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDuration(page.avg_time)}
                          </span>
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4" />
                            {page.avg_scroll}% scroll
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Recente Leads</h2>
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                {leads.map((lead) => (
                  <div key={lead.id} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-yopex-green" />
                        <span className="font-bold text-gray-800">{lead.company_name}</span>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded ${
                          lead.status === 'new'
                            ? 'bg-green-100 text-green-800'
                            : lead.status === 'contacted'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {lead.status}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        {lead.email}
                      </p>
                      {lead.phone && (
                        <p className="flex items-center gap-2">
                          <span className="w-4 h-4">📞</span>
                          {lead.phone}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 mt-2">{formatDate(lead.created_at)}</p>
                      <div className="flex gap-4 text-xs text-gray-500 mt-2">
                        <span>{lead.total_sessions_before_conversion} sessies</span>
                        <span>{lead.total_pageviews_before_conversion} pageviews</span>
                        <span>Score: {lead.lead_score}</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        <span>1e bezoek: {lead.first_touch_page}</span>
                        <br />
                        <span>Conversie: {lead.conversion_page}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
