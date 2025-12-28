import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { data: visitors } = await supabase
      .from('visitors')
      .select('*')
      .eq('is_lead', false);

    const hotLeads = [];

    for (const visitor of visitors || []) {
      let score = 0;

      if (visitor.total_sessions >= 3) score += 20;
      if (visitor.total_sessions >= 5) score += 20;
      if (visitor.total_pageviews >= 10) score += 15;
      if (visitor.total_pageviews >= 20) score += 15;

      const { data: pageViews } = await supabase
        .from('page_views')
        .select('page_path')
        .eq('visitor_id', visitor.id);

      const visitedOffertePage = pageViews?.some(pv => pv.page_path === '/offerte-aanvragen');
      if (visitedOffertePage) score += 30;

      const { data: events } = await supabase
        .from('events')
        .select('event_type')
        .eq('visitor_id', visitor.id);

      const formStarted = events?.some(e => e.event_type === 'form_start');
      if (formStarted) score += 40;

      const { data: abandonments } = await supabase
        .from('form_abandonments')
        .select('*')
        .eq('visitor_id', visitor.id);

      if (abandonments && abandonments.length > 0) score += 50;

      await supabase
        .from('visitors')
        .update({ lead_score: score })
        .eq('id', visitor.id);

      if (score >= 70) {
        hotLeads.push({
          visitor_id: visitor.id,
          score,
          sessions: visitor.total_sessions,
          pageviews: visitor.total_pageviews,
        });
      }
    }

    const { data: leads } = await supabase
      .from('leads')
      .select('*')
      .is('synced_to_crm', false);

    for (const lead of leads || []) {
      let score = 0;

      if (lead.total_sessions_before_conversion >= 3) score += 20;
      if (lead.total_pageviews_before_conversion >= 10) score += 20;

      const daysSinceCreation = Math.floor(
        (Date.now() - new Date(lead.created_at).getTime()) / (1000 * 60 * 60 * 24)
      );
      
      if (daysSinceCreation <= 1) score += 30;
      if (daysSinceCreation <= 7) score += 20;

      score += 30;

      await supabase
        .from('leads')
        .update({ lead_score: score })
        .eq('id', lead.id);
    }

    return new Response(
      JSON.stringify({
        success: true,
        processed_visitors: visitors?.length || 0,
        hot_leads: hotLeads.length,
        leads_scored: leads?.length || 0,
        hot_leads_details: hotLeads,
      }),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});