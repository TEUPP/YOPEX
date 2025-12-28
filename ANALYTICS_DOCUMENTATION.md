# Analytics & Lead Tracking Systeem - Documentatie

## Overzicht

Uw website heeft nu een compleet analytics en lead tracking systeem dat automatisch alle belangrijke KPI's bijhoudt en leads identificeert voor uw CRM.

## Wat wordt er bijgehouden?

### 1. Bezoeker Analytics
- **Unieke bezoekers**: Elke bezoeker krijgt een uniek ID (opgeslagen in localStorage)
- **Sessies**: Automatische sessie tracking (30 minuten timeout)
- **Page views**: Welke pagina's worden bezocht en hoe lang
- **Scroll depth**: Hoe ver bezoekers scrollen op elke pagina
- **Device info**: Browser, besturingssysteem, device type

### 2. Gedrag Tracking
- **Clicks**: Alle belangrijke clicks worden getrackt
- **Form interactions**:
  - Wanneer iemand een formulier start
  - Welke velden worden ingevuld
  - Form abandonments (formulier gestart maar niet afgemaakt)
  - Formulier submissions

### 3. Lead Intelligence
- **Lead scoring**: Automatische score (0-100) op basis van gedrag
- **Lead source**: Waar de lead vandaan komt
- **Journey tracking**: Eerste pagina, aantal sessies/pageviews voor conversie
- **Hot lead detection**: Bezoekers met hoge intent worden automatisch geïdentificeerd

## Dashboard

Toegang tot het analytics dashboard via: **`/analytics`**

### Dashboard Functies:
- **KPI Overzicht**: Bezoekers, sessies, pageviews, events, leads
- **Top Pagina's**: Meest bezochte pagina's met gemiddelde tijd en scroll depth
- **Leads Overzicht**: Alle leads met hun details en lead score
- **Tijdsfilters**: Bekijk data van vandaag, 7 dagen, 30 dagen of alles
- **Real-time updates**: Data wordt live bijgewerkt

## Lead Scoring Systeem

Leads krijgen automatisch een score op basis van gedrag:

### Score Criteria voor Bezoekers:
- **3+ sessies**: +20 punten
- **5+ sessies**: +20 extra punten
- **10+ pageviews**: +15 punten
- **20+ pageviews**: +15 extra punten
- **Offerte pagina bezocht**: +30 punten
- **Formulier gestart**: +40 punten
- **Formulier abandoned**: +50 punten (hoge intent!)

### Score >= 70 = HOT LEAD
Deze bezoekers zijn klaar voor contact en kunnen automatisch naar HubSpot worden gestuurd.

## Edge Functions

### 1. Lead Scoring (`/functions/v1/lead-scoring`)
Berekent automatisch lead scores voor alle bezoekers en identificeert hot leads.

**Gebruik:**
```bash
curl -X POST https://[your-project].supabase.co/functions/v1/lead-scoring
```

**Response:**
```json
{
  "success": true,
  "processed_visitors": 45,
  "hot_leads": 5,
  "leads_scored": 12,
  "hot_leads_details": [...]
}
```

### 2. HubSpot Sync (`/functions/v1/sync-to-hubspot`)
Synchroniseert automatisch hot leads (score >= 70) naar HubSpot CRM.

**Configuratie:**
Om HubSpot integratie te activeren, voeg een environment variable toe in Supabase:
- `HUBSPOT_API_KEY`: Uw HubSpot Private App Access Token

**Gebruik:**
```bash
curl -X POST https://[your-project].supabase.co/functions/v1/sync-to-hubspot
```

**Response:**
```json
{
  "success": true,
  "total_leads": 5,
  "synced": 5,
  "errors": []
}
```

## Database Tabellen

### `visitors`
Unieke bezoekers met totaal aantal sessies, pageviews en lead score.

### `sessions`
Individuele sessies met referrer, UTM parameters en device info.

### `page_views`
Alle pageviews met tijd op pagina en scroll depth.

### `events`
Alle gebruikers interacties (clicks, scrolls, form events).

### `leads`
Geconverteerde leads met alle journey data.

### `form_abandonments`
Formulieren die gestart maar niet afgemaakt zijn.

## CRM Integratie

### HubSpot
Het systeem kan automatisch hot leads naar HubSpot pushen met:
- Contact informatie (email, naam, telefoon, bedrijf)
- Lead score
- Lead status
- First touch page en conversion page
- Aantal sessies en pageviews voor conversie
- Metadata (branche, vestigingslanden, etc.)

### Setup HubSpot:
1. Ga naar HubSpot → Settings → Integrations → Private Apps
2. Maak een nieuwe Private App aan
3. Geef permissies voor "CRM" → "Contacts" (Write)
4. Kopieer de Access Token
5. Voeg toe als environment variable in Supabase: `HUBSPOT_API_KEY`

## Automatisering

### Aanbevolen Setup:
1. **Dagelijks lead scoring draaien**:
   - Gebruik Supabase Cron Jobs of een externe scheduler
   - Call `/functions/v1/lead-scoring` elke dag

2. **Hot leads naar HubSpot synchen**:
   - Direct na lead scoring
   - Call `/functions/v1/sync-to-hubspot`

3. **Dashboard monitoring**:
   - Check dagelijks het `/analytics` dashboard
   - Let op form abandonments (potentiële leads die je kan opvolgen)

## Privacy & GDPR

- Geen persoonlijk identificeerbare informatie wordt getrackt tenzij vrijwillig verstrekt
- Visitor IDs zijn anoniem en lokaal opgeslagen
- Lead data bevat alleen vrijwillig verstrekte informatie via formulieren
- Alle data is opgeslagen in uw eigen Supabase database

## Tips voor Optimalisatie

1. **Hoge form abandonment rate?**
   - Formulier te lang
   - Maak velden optioneel
   - Voeg voortgangsindicator toe

2. **Lage conversie rate?**
   - Check welke pagina's bezoekers als laatste zien
   - Voeg meer call-to-actions toe
   - Optimaliseer offerte pagina

3. **Veel hot leads die niet converteren?**
   - Neem proactief contact op met bezoekers die 3+ keer de offerte pagina bezoeken
   - Gebruik form abandonment data om ze persoonlijk te benaderen

## Support

Voor vragen of hulp bij het systeem, check de Supabase documentatie of neem contact op.

## Next Steps

1. **Voeg tracking toe aan meer interacties**:
   - Buttons (gebruik `analytics.trackClick('button-name')`)
   - Downloads
   - Video views

2. **Email campagnes**:
   - Gebruik lead data voor gerichte email campagnes
   - Segment op basis van gedrag en lead score

3. **A/B testing**:
   - Track welke pagina varianten beter presteren
   - Optimaliseer op basis van data

4. **Retargeting**:
   - Gebruik hot lead data voor Facebook/Google retargeting
   - Target bezoekers met hoge intent maar geen conversie
