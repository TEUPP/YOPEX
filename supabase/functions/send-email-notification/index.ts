import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface EmailRequest {
  type: 'offerte' | 'interested_lead';
  data: any;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { type, data }: EmailRequest = await req.json();
    const resendApiKey = Deno.env.get('RESEND_API_KEY');

    if (!resendApiKey) {
      throw new Error('RESEND_API_KEY is not configured');
    }

    let emailSubject: string;
    let emailHtml: string;

    if (type === 'offerte') {
      emailSubject = `Nieuwe Offerte Aanvraag van ${data.bedrijfsnaam}`;
      emailHtml = `
        <h2>Nieuwe Offerte Aanvraag</h2>
        <p><strong>Bedrijfsnaam:</strong> ${data.bedrijfsnaam}</p>
        <p><strong>Contactpersoon:</strong> ${data.contactpersoon}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Telefoonnummer:</strong> ${data.telefoonnummer}</p>
        <p><strong>Service Type:</strong> ${data.service_type}</p>
        <p><strong>Bericht:</strong></p>
        <p>${data.bericht || 'Geen bericht'}</p>
        <hr>
        <p><small>Aangevraagd op: ${new Date(data.created_at).toLocaleString('nl-NL')}</small></p>
      `;
    } else if (type === 'interested_lead') {
      emailSubject = `Nieuwe Geïnteresseerde Lead: ${data.email}`;
      emailHtml = `
        <h2>Nieuwe Geïnteresseerde Lead</h2>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Bron:</strong> ${data.source || 'Website'}</p>
        <hr>
        <p><small>Aangemeld op: ${new Date(data.created_at).toLocaleString('nl-NL')}</small></p>
      `;
    } else {
      throw new Error('Invalid email type');
    }

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'YOPEX <onboarding@resend.dev>',
        to: ['info@yopex.nl'],
        subject: emailSubject,
        html: emailHtml,
      }),
    });

    if (!resendResponse.ok) {
      const errorData = await resendResponse.text();
      throw new Error(`Resend API error: ${errorData}`);
    }

    const result = await resendResponse.json();

    return new Response(
      JSON.stringify({ success: true, messageId: result.id }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error'
      }),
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