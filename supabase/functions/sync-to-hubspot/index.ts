import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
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
    const hubspotApiKey = Deno.env.get('HUBSPOT_API_KEY');

    if (!hubspotApiKey) {
      return new Response(
        JSON.stringify({ 
          error: 'HubSpot API key not configured',
          message: 'Please configure HUBSPOT_API_KEY environment variable'
        }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { data: leads } = await supabase
      .from('leads')
      .select('*')
      .eq('synced_to_crm', false)
      .gte('lead_score', 70);

    if (!leads || leads.length === 0) {
      return new Response(
        JSON.stringify({
          success: true,
          message: 'No hot leads to sync',
          synced: 0,
        }),
        {
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    let syncedCount = 0;
    const errors = [];

    for (const lead of leads) {
      try {
        const hubspotContact = {
          properties: {
            email: lead.email,
            company: lead.company_name,
            phone: lead.phone,
            lead_score: lead.lead_score,
            lead_status: lead.status,
            first_touch_page: lead.first_touch_page,
            conversion_page: lead.conversion_page,
            sessions_before_conversion: lead.total_sessions_before_conversion,
            pageviews_before_conversion: lead.total_pageviews_before_conversion,
            lead_source: lead.lead_source,
          },
        };

        const response = await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${hubspotApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(hubspotContact),
        });

        if (response.ok) {
          await supabase
            .from('leads')
            .update({
              synced_to_crm: true,
              crm_sync_at: new Date().toISOString(),
            })
            .eq('id', lead.id);

          syncedCount++;
        } else {
          const errorData = await response.json();
          errors.push({
            lead_id: lead.id,
            email: lead.email,
            error: errorData,
          });
        }
      } catch (error) {
        errors.push({
          lead_id: lead.id,
          email: lead.email,
          error: error.message,
        });
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        total_leads: leads.length,
        synced: syncedCount,
        errors: errors.length > 0 ? errors : undefined,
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