import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { email, firstName, consent, consentText } = await req.json();

    if (!email || !firstName) {
      return new Response(
        JSON.stringify({ error: "Email en voornaam zijn verplicht" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    if (!consent) {
      return new Response(
        JSON.stringify({ error: "Je moet toestemming geven om door te gaan" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const ipAddress = req.headers.get("x-forwarded-for") ||
                      req.headers.get("x-real-ip") ||
                      "unknown";

    const unsubscribeToken = crypto.randomUUID();

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { error: dbError } = await supabase
      .from("interested_leads")
      .insert({
        email: email.toLowerCase(),
        first_name: firstName,
        source: "homepage",
        consent_given: true,
        consent_timestamp: new Date().toISOString(),
        consent_ip_address: ipAddress,
        marketing_consent_text: consentText,
        unsubscribe_token: unsubscribeToken,
      });

    if (dbError) {
      if (dbError.code === "23505") {
        return new Response(
          JSON.stringify({ error: "Dit e-mailadres is al geregistreerd" }),
          {
            status: 400,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      throw dbError;
    }

    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    
    if (!resendApiKey) {
      console.error("RESEND_API_KEY not configured");
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: "Inschrijving geslaagd (email niet verzonden - configuratie ontbreekt)" 
        }),
        {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const emailContent = `Beste ${firstName},

Dank je wel voor je interesse in YOPEX.

Als ondernemer herken je dit waarschijnlijk:
je bent continu bezig met bestellingen, voorraad, leveringen, vragen van klanten, problemen met transport of planning — terwijl je eigenlijk wilt bouwen aan je bedrijf. Je wilt verkopen, ontwikkelen, verbeteren. Maar de operatie slokt je tijd en energie op.

Veel ondernemers lopen hier tegenaan. Niet omdat ze het verkeerd doen, maar omdat de logistiek vaak niet zo is ingericht dat deze écht ondersteunt.

Mijn naam is Danny Laban, en YOPEX is ontstaan om ondernemers weer te laten ondernemen.

Wat wij in de markt zien, is dat veel logistieke dienstverleners vastzitten in oude patronen. Ze voeren uit wat de klant vraagt, maar nemen geen verantwoordelijkheid voor het geheel. Er wordt gewerkt op opdrachtbasis, niet op partnership. Dat leidt tot versnippering, inefficiëntie en frustratie.

Daar komt bij dat transparantie vaak ontbreekt. Klanten krijgen beperkte inzichten, voelen zich afhankelijk en worden daardoor terughoudend in het delen van informatie. En zonder openheid kun je logistiek simpelweg niet goed organiseren. Geen inzicht betekent geen optimalisatie.

Dat is de kern van het probleem.
En dat moet anders.

Bij YOPEX geloven we dat logistiek geen kostenpost of noodzakelijk kwaad zou moeten zijn, maar een strategisch onderdeel van je onderneming. Een verlengstuk van je operatie. Daarom nemen wij niet alleen taken over, maar eigenaarschap.

Wij richten ons op ondernemers met fysieke producten die willen groeien, maar vastlopen in hun dagelijkse operatie. Door import, supply chain, warehousing, fulfilment, transport én customer service onder één dak te brengen, creëren we overzicht, rust en ruimte.

Bij YOPEX krijg je één vaste Operational Account Manager.
Jouw aanspreekpunt die jouw volledige operatie overziet, interne afdelingen coördineert en actief meedenkt. Iemand die signaleert wanneer voorraad dreigt op te raken, die adviseert over inkoop en schaalbaarheid, en die problemen oplost voordat jij ze überhaupt merkt.

Wij willen geen leverancier zijn die alleen uitvoert.
Wij willen een partner zijn die vooruitkijkt.

YOPEX staat aan het begin van deze reis. We bouwen dit concept zorgvuldig op, juist omdat we geloven dat ondernemers behoefte hebben aan een logistieke partner die echt ontzorgt — transparant, betrokken en gericht op groei.

Ons doel is helder:
ruimte creëren.
Ruimte om te groeien.
Ruimte om te ontwikkelen.
Ruimte om weer ondernemer te zijn.

Dank dat je geïnteresseerd bent in dit idee. In de komende periode deel ik meer over hoe we YOPEX verder vormgeven en voor wie dit het meeste waarde oplevert. Uiteraard geheel vrijblijvend.

Heb je vragen of wil je jouw situatie eens delen? Dan hoor ik graag van je.

Hartelijke groet,

Danny Laban
Oprichter YOPEX
www.yopex.eu

---

Je ontvangt deze email omdat je je hebt ingeschreven op www.yopex.eu

Wil je geen emails meer ontvangen? Klik hier om uit te schrijven:
https://www.yopex.eu/uitschrijven?token=${unsubscribeToken}

YOPEX - www.yopex.eu - info@yopex.eu`;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: "YOPEX <info@yopex.eu>",
        to: [email],
        subject: "Welkom bij YOPEX - Ruimte om weer ondernemer te zijn",
        text: emailContent,
      }),
    });

    if (!resendResponse.ok) {
      const errorData = await resendResponse.text();
      console.error("Resend API error:", errorData);
      throw new Error(`Failed to send email: ${errorData}`);
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Bedankt voor je inschrijving! Check je inbox voor meer informatie." 
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: "Er is iets misgegaan. Probeer het later opnieuw." }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});