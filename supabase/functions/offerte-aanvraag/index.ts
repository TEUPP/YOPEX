import { createClient } from 'npm:@supabase/supabase-js@2.57.4';
import { Resend } from 'npm:resend@4.0.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const resend = new Resend(Deno.env.get('RESEND_API_KEY'));

interface OfferteFormData {
  bedrijfsnaam: string;
  contactpersoon: string;
  email: string;
  telefoonnummer: string;
  [key: string]: any;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const formData: OfferteFormData = await req.json();

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const { data: insertData, error: insertError } = await supabase
      .from('offerte_aanvragen')
      .insert({
        bedrijfsnaam: formData.bedrijfsnaam,
        contactpersoon: formData.contactpersoon,
        email: formData.email,
        telefoonnummer: formData.telefoonnummer,
        form_data: formData,
        status: 'pending'
      })
      .select()
      .single();

    if (insertError) {
      console.error('Database insert error:', insertError);
      throw insertError;
    }

    const excelContent = generateExcelData(formData);
    const pdfContent = generatePDFData(formData);

    await sendEmailToOwner(formData, excelContent);
    await sendEmailToCustomer(formData, pdfContent);

    // Create contact and deal in HubSpot
    try {
      await createHubSpotContactAndDeal(formData, insertData.id);
    } catch (hubspotError) {
      console.error('HubSpot integration error:', hubspotError);
      // Continue even if HubSpot fails - we don't want to fail the entire request
    }

    return new Response(
      JSON.stringify({ success: true, id: insertData.id }),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      },
    );
  } catch (error) {
    console.error('Error processing offerte aanvraag:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      },
    );
  }
});

function generateExcelData(formData: OfferteFormData): string {
  const rows = [
    ['LOGISTIEKE INTAKE VRAGENLIJST'],
    [''],
    ['1. Bedrijfsgegevens'],
    ['Bedrijfsnaam', formData.bedrijfsnaam],
    ['Contactpersoon', formData.contactpersoon],
    ['E-mailadres', formData.email],
    ['Telefoonnummer', formData.telefoonnummer],
    ['Vestigingsland(en)', formData.vestigingslanden || ''],
    ['Branche / Type Business', formData.branche || ''],
    ['Website', formData.website || ''],
    [''],
    ['2. Opslag - Capaciteit & Bezetting'],
    ['Gemiddelde opslag (aantal pallets)', formData.opslagGemiddeld || ''],
    ['Minimale opslag (aantal pallets)', formData.opslagMinimaal || ''],
    ['Maximale opslag (aantal pallets)', formData.opslagMaximaal || ''],
    ['Verwachte groei komende 12 maanden', formData.verwachteGroei || ''],
    ['Benodigde vrije voorraadbuffers', formData.voorraadbuffers || ''],
    [''],
    ['3. Inslag (Inbound)'],
    ['Aantal inbound zendingen per week', formData.inboundZendingen || ''],
    ['Gemiddeld aantal pallets per inbound', formData.palletsPerInbound || ''],
    ['Maximaal aantal pallets per inbound', formData.maxPalletsInbound || ''],
    ['Type levering', Array.isArray(formData.typeLevering) ? formData.typeLevering.join(', ') : ''],
    ['Levervensters vereist', formData.levervensters || ''],
    ['Gemiddelde lossnelheid', formData.lossnelheid || ''],
    [''],
    ['4. Type Goederen'],
    ['Type pallets', formData.typePallets || ''],
    ['Afwijkende palletafmetingen', formData.afwijkendePallets || ''],
    ['Gemiddeld gewicht per pallet (kg)', formData.gewichtPerPallet || ''],
    ['Maximale pallethoogte (cm)', formData.pallethoogte || ''],
    ['Aantal verschillende SKU\'s/artikelen', formData.aantalSKU || ''],
    ['Type goederen', formData.typeGoederen || ''],
    [''],
    ['5. Administratie & Registratie'],
    ['Batchregistratie vereist', formData.batchRegistratie || ''],
    ['THT/TGT-registratie vereist', formData.thtRegistratie || ''],
    ['Serienummerregistratie vereist', formData.serienummerRegistratie || ''],
    ['Lottracking noodzakelijk', formData.lottracking || ''],
    ['Rapportages gewenst', formData.rapportages || ''],
    [''],
    ['6. Voorraadlogica'],
    ['Uitgiftevolgorde', formData.uitgiftevolgorde || ''],
    [''],
    ['7. Orderverwerking (Outbound)'],
    ['Aantal orders per maand', formData.ordersPerMaand || ''],
    ['Gemiddeld aantal orderregels per order', formData.orderregelsGemiddeld || ''],
    ['Maximaal aantal orderregels per order', formData.orderregelsMaximaal || ''],
    ['Piekdagen', formData.piekdagen || ''],
    ['Cut-off tijd voor same-day verzending', formData.cutoffTijd || ''],
    ['Gewenste levertijd', formData.gewensteLevertijd || ''],
    [''],
    ['8. Pickeenheden'],
    ['Pickeenheden', Array.isArray(formData.pickeenheden) ? formData.pickeenheden.join(', ') : ''],
    ['Verdeling in %', formData.verdelingPickeenheden || ''],
    ['Cross-docking vereist', formData.crossDocking || ''],
    [''],
    ['9. Value Added Services (VAS)'],
    ['VAS Services', Array.isArray(formData.vasServices) ? formData.vasServices.join(', ') : ''],
    ['Gemiddeld aantal VAS-activiteiten per maand', formData.vasAantalPerMaand || ''],
    [''],
    ['10. Verpakking & Verzendmiddelen'],
    ['Type verpakking', Array.isArray(formData.typeVerpakking) ? formData.typeVerpakking.join(', ') : ''],
    ['Speciale verpakkingswensen', formData.specifiekeVerpakkingswensen || ''],
    ['Verzendwijze', Array.isArray(formData.verzendwijze) ? formData.verzendwijze.join(', ') : ''],
    ['Voorkeursvervoerders', formData.voorkeursvervoerders || ''],
    [''],
    ['11. Gevaarlijke Stoffen'],
    ['Bevat gevaarlijke stoffen (ADR)', formData.gevaarlijkeStoffen || ''],
    ['ADR-klasse(s)', formData.adrKlasse || ''],
    ['Opslag onder speciale veiligheidsvoorschriften', formData.speciaaleVeiligheid || ''],
    [''],
    ['12. Duurzaamheid'],
    ['Duurzaamheidsprioriteit (1-5)', formData.duurzaamheidPrioriteit || ''],
    ['CO₂-reductie', formData.co2Reductie ? 'Ja' : 'Nee'],
    ['Gerecyclede verpakking', formData.gerecycledeVerpakking ? 'Ja' : 'Nee'],
    ['Elektrisch transport', formData.elektrischTransport ? 'Ja' : 'Nee'],
    ['Duurzame opslag', formData.duurzameOpslag ? 'Ja' : 'Nee'],
    [''],
    ['13. IT & Koppelingen'],
    ['WMS/ERP-systeem', formData.wmsErpSysteem || ''],
    ['Koppeling gewenst via', Array.isArray(formData.koppeling) ? formData.koppeling.join(', ') : ''],
    ['Realtime voorraadinzage vereist', formData.realtimeVoorraad || ''],
    [''],
    ['14. Contract & Planning'],
    ['Gewenste startdatum samenwerking', formData.startdatum || ''],
    ['Gewenste contractduur', formData.contractduur || ''],
    ['Verwacht volume-ontwikkelplan', formData.volumeOntwikkelplan || ''],
    [''],
    ['15. Overig'],
    ['Aanvullende eisen of bijzonderheden', formData.aanvullendeEisen || ''],
    ['Doorslaggevende factor', formData.doorslaggevendeFactor || ''],
  ];

  const csvContent = rows.map(row => row.map(cell => `\"${cell}\"`).join(',')).join('\n');
  return csvContent;
}

function generatePDFData(formData: OfferteFormData): string {
  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset=\"UTF-8\">
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 40px;
      line-height: 1.6;
      color: #333;
    }
    .header {
      background-color: #003366;
      color: white;
      padding: 20px;
      margin: -40px -40px 30px -40px;
    }
    h1 {
      color: white;
      margin: 0;
    }
    h2 {
      color: #003366;
      border-bottom: 3px solid #FF8C00;
      padding-bottom: 5px;
      margin-top: 30px;
    }
    .section {
      margin-bottom: 25px;
      padding: 15px;
      background-color: #f8f9fa;
      border-radius: 5px;
    }
    .field {
      margin: 8px 0;
      padding: 5px 0;
    }
    .label {
      font-weight: bold;
      color: #003366;
      display: inline-block;
      min-width: 250px;
    }
    .value {
      color: #555;
    }
    .footer {
      margin-top: 50px;
      padding-top: 20px;
      border-top: 2px solid #003366;
      color: #666;
      font-size: 14px;
    }
  </style>
</head>
<body>
  <div class=\"header\">
    <h1>Offerte Aanvraag - Evo PL B.V.</h1>
    <p style=\"margin: 10px 0 0 0;\">Bevestiging van uw aanvraag</p>
  </div>

  <p>Beste ${formData.contactpersoon},</p>
  <p>Hartelijk dank voor uw offerte aanvraag. Hieronder vindt u een volledig overzicht van alle door u ingevulde gegevens.</p>

  <h2>1. Bedrijfsgegevens</h2>
  <div class=\"section\">
    <div class=\"field\"><span class=\"label\">Bedrijfsnaam:</span> <span class=\"value\">${formData.bedrijfsnaam}</span></div>
    <div class=\"field\"><span class=\"label\">Contactpersoon:</span> <span class=\"value\">${formData.contactpersoon}</span></div>
    <div class=\"field\"><span class=\"label\">E-mailadres:</span> <span class=\"value\">${formData.email}</span></div>
    <div class=\"field\"><span class=\"label\">Telefoonnummer:</span> <span class=\"value\">${formData.telefoonnummer}</span></div>
    ${formData.vestigingslanden && Array.isArray(formData.vestigingslanden) && formData.vestigingslanden.length > 0 ? `<div class=\"field\"><span class=\"label\">Vestigingsland(en):</span> <span class=\"value\">${formData.vestigingslanden.join(', ')}</span></div>` : ''}
    ${formData.branche ? `<div class=\"field\"><span class=\"label\">Branche:</span> <span class=\"value\">${formData.branche}</span></div>` : ''}
    ${formData.website ? `<div class=\"field\"><span class=\"label\">Website:</span> <span class=\"value\">${formData.website}</span></div>` : ''}
  </div>

  <h2>2. Opslag - Capaciteit & Bezetting</h2>
  <div class=\"section\">
    ${formData.opslagGemiddeld ? `<div class=\"field\"><span class=\"label\">Gemiddelde opslag:</span> <span class=\"value\">${formData.opslagGemiddeld} pallets</span></div>` : ''}
    ${formData.opslagMinimaal ? `<div class=\"field\"><span class=\"label\">Minimale opslag:</span> <span class=\"value\">${formData.opslagMinimaal} pallets</span></div>` : ''}
    ${formData.opslagMaximaal ? `<div class=\"field\"><span class=\"label\">Maximale opslag:</span> <span class=\"value\">${formData.opslagMaximaal} pallets</span></div>` : ''}
    ${formData.verwachteGroei ? `<div class=\"field\"><span class=\"label\">Verwachte groei:</span> <span class=\"value\">${formData.verwachteGroei}%</span></div>` : ''}
    ${formData.voorraadbuffers ? `<div class=\"field\"><span class=\"label\">Voorraadbuffers:</span> <span class=\"value\">${formData.voorraadbuffers}</span></div>` : ''}
  </div>

  <h2>3. Inslag (Inbound)</h2>
  <div class=\"section\">
    ${formData.inboundZendingen ? `<div class=\"field\"><span class=\"label\">Inbound zendingen per week:</span> <span class=\"value\">${formData.inboundZendingen}</span></div>` : ''}
    ${formData.palletsPerInbound ? `<div class=\"field\"><span class=\"label\">Pallets per inbound:</span> <span class=\"value\">${formData.palletsPerInbound}</span></div>` : ''}
    ${formData.maxPalletsInbound ? `<div class=\"field\"><span class=\"label\">Max pallets per inbound:</span> <span class=\"value\">${formData.maxPalletsInbound}</span></div>` : ''}
    ${formData.typeLevering && Array.isArray(formData.typeLevering) && formData.typeLevering.length > 0 ? `<div class=\"field\"><span class=\"label\">Type levering:</span> <span class=\"value\">${formData.typeLevering.join(', ')}</span></div>` : ''}
    ${formData.levervensters ? `<div class=\"field\"><span class=\"label\">Levervensters:</span> <span class=\"value\">${formData.levervensters}</span></div>` : ''}
    ${formData.lossnelheid ? `<div class=\"field\"><span class=\"label\">Lossnelheid:</span> <span class=\"value\">${formData.lossnelheid}</span></div>` : ''}
  </div>

  <h2>4. Type Goederen</h2>
  <div class=\"section\">
    ${formData.typePallets ? `<div class=\"field\"><span class=\"label\">Type pallets:</span> <span class=\"value\">${formData.typePallets}</span></div>` : ''}
    ${formData.afwijkendePallets ? `<div class=\"field\"><span class=\"label\">Afwijkende pallets:</span> <span class=\"value\">${formData.afwijkendePallets}</span></div>` : ''}
    ${formData.gewichtPerPallet ? `<div class=\"field\"><span class=\"label\">Gewicht per pallet:</span> <span class=\"value\">${formData.gewichtPerPallet} kg</span></div>` : ''}
    ${formData.pallethoogte ? `<div class=\"field\"><span class=\"label\">Pallethoogte:</span> <span class=\"value\">${formData.pallethoogte} cm</span></div>` : ''}
    ${formData.aantalSKU ? `<div class=\"field\"><span class=\"label\">Aantal SKU's:</span> <span class=\"value\">${formData.aantalSKU}</span></div>` : ''}
    ${formData.typeGoederen ? `<div class=\"field\"><span class=\"label\">Type goederen:</span> <span class=\"value\">${formData.typeGoederen}</span></div>` : ''}
  </div>

  <h2>5. Orderverwerking (Outbound)</h2>
  <div class=\"section\">
    ${formData.ordersPerMaand ? `<div class=\"field\"><span class=\"label\">Orders per maand:</span> <span class=\"value\">${formData.ordersPerMaand}</span></div>` : ''}
    ${formData.orderregelsGemiddeld ? `<div class=\"field\"><span class=\"label\">Gemiddeld orderregels:</span> <span class=\"value\">${formData.orderregelsGemiddeld}</span></div>` : ''}
    ${formData.orderregelsMaximaal ? `<div class=\"field\"><span class=\"label\">Max orderregels:</span> <span class=\"value\">${formData.orderregelsMaximaal}</span></div>` : ''}
    ${formData.cutoffTijd ? `<div class=\"field\"><span class=\"label\">Cut-off tijd:</span> <span class=\"value\">${formData.cutoffTijd}</span></div>` : ''}
    ${formData.gewensteLevertijd ? `<div class=\"field\"><span class=\"label\">Gewenste levertijd:</span> <span class=\"value\">${formData.gewensteLevertijd}</span></div>` : ''}
  </div>

  ${formData.vasServices && Array.isArray(formData.vasServices) && formData.vasServices.length > 0 ? `
  <h2>6. Value Added Services</h2>
  <div class=\"section\">
    <div class=\"field\"><span class=\"label\">VAS Services:</span> <span class=\"value\">${formData.vasServices.join(', ')}</span></div>
    ${formData.vasAantalPerMaand ? `<div class=\"field\"><span class=\"label\">VAS per maand:</span> <span class=\"value\">${formData.vasAantalPerMaand}</span></div>` : ''}
  </div>
  ` : ''}

  ${formData.wmsErpSysteem || formData.realtimeVoorraad ? `
  <h2>7. IT & Koppelingen</h2>
  <div class=\"section\">
    ${formData.wmsErpSysteem ? `<div class=\"field\"><span class=\"label\">WMS/ERP Systeem:</span> <span class=\"value\">${formData.wmsErpSysteem}</span></div>` : ''}
    ${formData.koppeling && Array.isArray(formData.koppeling) && formData.koppeling.length > 0 ? `<div class=\"field\"><span class=\"label\">Koppeling via:</span> <span class=\"value\">${formData.koppeling.join(', ')}</span></div>` : ''}
    ${formData.realtimeVoorraad ? `<div class=\"field\"><span class=\"label\">Realtime voorraad:</span> <span class=\"value\">${formData.realtimeVoorraad}</span></div>` : ''}
  </div>
  ` : ''}

  ${formData.startdatum || formData.contractduur ? `
  <h2>8. Contract & Planning</h2>
  <div class=\"section\">
    ${formData.startdatum ? `<div class=\"field\"><span class=\"label\">Gewenste startdatum:</span> <span class=\"value\">${formData.startdatum}</span></div>` : ''}
    ${formData.contractduur ? `<div class=\"field\"><span class=\"label\">Contractduur:</span> <span class=\"value\">${formData.contractduur}</span></div>` : ''}
    ${formData.volumeOntwikkelplan ? `<div class=\"field\"><span class=\"label\">Volume ontwikkelplan:</span> <span class=\"value\">${formData.volumeOntwikkelplan}</span></div>` : ''}
  </div>
  ` : ''}

  ${formData.aanvullendeEisen || formData.doorslaggevendeFactor ? `
  <h2>9. Overige Informatie</h2>
  <div class=\"section\">
    ${formData.aanvullendeEisen ? `<div class=\"field\"><span class=\"label\">Aanvullende eisen:</span> <span class=\"value\">${formData.aanvullendeEisen}</span></div>` : ''}
    ${formData.doorslaggevendeFactor ? `<div class=\"field\"><span class=\"label\">Doorslaggevende factor:</span> <span class=\"value\">${formData.doorslaggevendeFactor}</span></div>` : ''}
  </div>
  ` : ''}

  <div class=\"footer\">
    <p><strong>Wat gebeurt er nu?</strong></p>
    <p>Ons team gaat direct aan de slag met uw aanvraag en neemt binnen 2 werkdagen contact met u op voor een persoonlijk gesprek en een passende offerte op maat.</p>
    <p style=\"margin-top: 30px;\">Met vriendelijke groet,<br><strong>Het team van Evo PL B.V.</strong></p>
    <p style=\"margin-top: 30px; font-size: 12px; color: #999;\">© ${new Date().getFullYear()} Evo PL B.V. - Alle rechten voorbehouden</p>
  </div>
</body>
</html>
  `;
  return htmlContent;
}

async function sendEmailToOwner(formData: OfferteFormData, excelContent: string) {
  try {
    const csvBase64 = btoa(unescape(encodeURIComponent(excelContent)));

    await resend.emails.send({
      from: 'Evo PL B.V. <noreply@resend.dev>',
      to: 'dannylaban@outlook.com',
      subject: `Nieuwe Offerte Aanvraag - ${formData.bedrijfsnaam}`,
      html: `
        <h2>Nieuwe Offerte Aanvraag Ontvangen</h2>
        <p><strong>Bedrijfsnaam:</strong> ${formData.bedrijfsnaam}</p>
        <p><strong>Contactpersoon:</strong> ${formData.contactpersoon}</p>
        <p><strong>E-mail:</strong> ${formData.email}</p>
        <p><strong>Telefoon:</strong> ${formData.telefoonnummer}</p>
        <p><strong>Branche:</strong> ${formData.branche || 'Niet opgegeven'}</p>

        <h3>Samenvatting</h3>
        <ul>
          <li><strong>Gemiddelde opslag:</strong> ${formData.opslagGemiddeld || 'N/A'} pallets</li>
          <li><strong>Orders per maand:</strong> ${formData.ordersPerMaand || 'N/A'}</li>
          <li><strong>Type goederen:</strong> ${formData.typeGoederen || 'N/A'}</li>
          <li><strong>Gewenste startdatum:</strong> ${formData.startdatum || 'N/A'}</li>
        </ul>

        <p>Alle details zijn beschikbaar in de bijgevoegde CSV met de volledige vragenlijst.</p>

        <hr>
        <p style=\"color: #666; font-size: 12px;\">Deze aanvraag is automatisch gegenereerd vanuit het offerte formulier.</p>
      `,
      attachments: [
        {
          filename: `offerte-aanvraag-${formData.bedrijfsnaam.replace(/[^a-z0-9]/gi, '_')}.csv`,
          content: csvBase64,
        },
      ],
    });

    console.log('Email sent to owner successfully');
  } catch (error) {
    console.error('Error sending email to owner:', error);
    throw error;
  }
}

async function sendEmailToCustomer(formData: OfferteFormData, pdfContent: string) {
  try {
    const htmlBase64 = btoa(unescape(encodeURIComponent(pdfContent)));

    await resend.emails.send({
      from: 'Evo PL B.V. <noreply@resend.dev>',
      to: formData.email,
      subject: 'Bevestiging: Uw Offerte Aanvraag is Ontvangen',
      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset=\"UTF-8\">
  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      background-color: #003366;
      color: white;
      padding: 30px 20px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 28px;
    }
    .content {
      background-color: #ffffff;
      padding: 30px 20px;
    }
    .info-box {
      background-color: #f8f9fa;
      border-left: 4px solid #FF8C00;
      padding: 15px;
      margin: 20px 0;
    }
    .section {
      margin: 25px 0;
    }
    .section h2 {
      color: #003366;
      font-size: 20px;
      margin-bottom: 15px;
      border-bottom: 2px solid #FF8C00;
      padding-bottom: 5px;
    }
    .field {
      margin: 10px 0;
      padding: 8px 0;
    }
    .label {
      font-weight: bold;
      color: #003366;
    }
    .value {
      color: #555;
    }
    .footer {
      background-color: #f8f9fa;
      padding: 20px;
      text-align: center;
      color: #666;
      font-size: 14px;
      margin-top: 30px;
    }
    .cta-box {
      background-color: #FF8C00;
      color: white;
      padding: 20px;
      text-align: center;
      margin: 30px 0;
      border-radius: 5px;
    }
  </style>
</head>
<body>
  <div class=\"container\">
    <div class=\"header\">
      <h1>✓ Aanvraag Ontvangen</h1>
    </div>

    <div class=\"content\">
      <p>Beste ${formData.contactpersoon},</p>

      <p>Hartelijk dank voor uw offerte aanvraag bij <strong>Evo PL B.V.</strong></p>

      <div class=\"info-box\">
        <strong>Wat gebeurt er nu?</strong><br>
        Ons team gaat direct aan de slag met uw aanvraag en neemt <strong>binnen 2 werkdagen</strong> contact met u op voor een persoonlijk gesprek en een passende offerte op maat.
      </div>

      <div class=\"section\">
        <h2>Uw Gegevens</h2>
        <div class=\"field\">
          <span class=\"label\">Bedrijfsnaam:</span>
          <span class=\"value\">${formData.bedrijfsnaam}</span>
        </div>
        <div class=\"field\">
          <span class=\"label\">Contactpersoon:</span>
          <span class=\"value\">${formData.contactpersoon}</span>
        </div>
        <div class=\"field\">
          <span class=\"label\">E-mailadres:</span>
          <span class=\"value\">${formData.email}</span>
        </div>
        <div class=\"field\">
          <span class=\"label\">Telefoonnummer:</span>
          <span class=\"value\">${formData.telefoonnummer}</span>
        </div>
        ${formData.branche ? `
        <div class=\"field\">
          <span class=\"label\">Branche:</span>
          <span class=\"value\">${formData.branche}</span>
        </div>
        ` : ''}
      </div>

      ${formData.opslagGemiddeld || formData.opslagMinimaal || formData.opslagMaximaal ? `
      <div class=\"section\">
        <h2>Opslag Informatie</h2>
        ${formData.opslagGemiddeld ? `
        <div class=\"field\">
          <span class=\"label\">Gemiddelde opslag:</span>
          <span class=\"value\">${formData.opslagGemiddeld} pallets</span>
        </div>
        ` : ''}
        ${formData.opslagMinimaal ? `
        <div class=\"field\">
          <span class=\"label\">Minimale opslag:</span>
          <span class=\"value\">${formData.opslagMinimaal} pallets</span>
        </div>
        ` : ''}
        ${formData.opslagMaximaal ? `
        <div class=\"field\">
          <span class=\"label\">Maximale opslag:</span>
          <span class=\"value\">${formData.opslagMaximaal} pallets</span>
        </div>
        ` : ''}
      </div>
      ` : ''}

      <div class=\"cta-box\">
        <h3 style=\"margin-top: 0;\">Vragen in de tussentijd?</h3>
        <p style=\"margin-bottom: 0;\">Neem gerust contact met ons op:<br>
        <strong>E-mail:</strong> info@evopl.nl<br>
        <strong>Telefoon:</strong> [Uw telefoonnummer]</p>
      </div>

      <p>We kijken ernaar uit om met u samen te werken!</p>

      <p>Met vriendelijke groet,<br>
      <strong>Het team van Evo PL B.V.</strong></p>
    </div>

    <div class=\"footer\">
      <p>Dit is een automatisch gegenereerde bevestiging van uw offerte aanvraag.</p>
      <p>© ${new Date().getFullYear()} Evo PL B.V. - Alle rechten voorbehouden</p>
    </div>
  </div>
</body>
</html>
      `,
      attachments: [
        {
          filename: `offerte-aanvraag-${formData.bedrijfsnaam.replace(/[^a-z0-9]/gi, '_')}.html`,
          content: htmlBase64,
        },
      ],
    });

    console.log('Email sent to customer successfully');
  } catch (error) {
    console.error('Error sending email to customer:', error);
    throw error;
  }
}

async function createHubSpotContactAndDeal(formData: OfferteFormData, recordId: string) {
  const hubspotApiKey = Deno.env.get('HUBSPOT_API_KEY');

  if (!hubspotApiKey) {
    throw new Error('HubSpot API key not configured');
  }

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${hubspotApiKey}`,
  };

  // Step 1: Create or update contact
  const contactData = {
    properties: {
      email: formData.email,
      firstname: formData.contactpersoon.split(' ')[0] || formData.contactpersoon,
      lastname: formData.contactpersoon.split(' ').slice(1).join(' ') || '',
      company: formData.bedrijfsnaam,
      phone: formData.telefoonnummer,
      website: formData.website || '',
      industry: formData.branche || '',
    },
  };

  // Try to find existing contact by email
  let contactId: string | null = null;

  try {
    const searchResponse = await fetch(
      `https://api.hubapi.com/crm/v3/objects/contacts/search`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          filterGroups: [
            {
              filters: [
                {
                  propertyName: 'email',
                  operator: 'EQ',
                  value: formData.email,
                },
              ],
            },
          ],
        }),
      }
    );

    if (searchResponse.ok) {
      const searchData = await searchResponse.json();
      if (searchData.results && searchData.results.length > 0) {
        contactId = searchData.results[0].id;
        console.log(`Found existing contact: ${contactId}`);

        // Update existing contact
        await fetch(`https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`, {
          method: 'PATCH',
          headers,
          body: JSON.stringify(contactData),
        });
      }
    }
  } catch (error) {
    console.error('Error searching for contact:', error);
  }

  // If no existing contact found, create new one
  if (!contactId) {
    const createContactResponse = await fetch(
      'https://api.hubapi.com/crm/v3/objects/contacts',
      {
        method: 'POST',
        headers,
        body: JSON.stringify(contactData),
      }
    );

    if (!createContactResponse.ok) {
      const errorText = await createContactResponse.text();
      throw new Error(`Failed to create contact: ${errorText}`);
    }

    const contactResult = await createContactResponse.json();
    contactId = contactResult.id;
    console.log(`Created new contact: ${contactId}`);
  }

  // Step 2: Create deal
  const dealAmount = formData.opslagGemiddeld
    ? parseFloat(formData.opslagGemiddeld) * 100
    : 0;

  const dealData = {
    properties: {
      dealname: `Offerte - ${formData.bedrijfsnaam}`,
      amount: dealAmount.toString(),
      dealstage: 'appointmentscheduled',
      pipeline: 'default',
      closedate: formData.startdatum || '',
      description: `
Offerte aanvraag details:
- Branche: ${formData.branche || 'N/A'}
- Gemiddelde opslag: ${formData.opslagGemiddeld || 'N/A'} pallets
- Orders per maand: ${formData.ordersPerMaand || 'N/A'}
- Type goederen: ${formData.typeGoederen || 'N/A'}
- Gewenste startdatum: ${formData.startdatum || 'N/A'}
- Contractduur: ${formData.contractduur || 'N/A'}

Database ID: ${recordId}
      `.trim(),
    },
    associations: [
      {
        to: { id: contactId },
        types: [
          {
            associationCategory: 'HUBSPOT_DEFINED',
            associationTypeId: 3,
          },
        ],
      },
    ],
  };

  const createDealResponse = await fetch(
    'https://api.hubapi.com/crm/v3/objects/deals',
    {
      method: 'POST',
      headers,
      body: JSON.stringify(dealData),
    }
  );

  if (!createDealResponse.ok) {
    const errorText = await createDealResponse.text();
    throw new Error(`Failed to create deal: ${errorText}`);
  }

  const dealResult = await createDealResponse.json();
  console.log(`Created deal: ${dealResult.id}`);

  return { contactId, dealId: dealResult.id };
}
