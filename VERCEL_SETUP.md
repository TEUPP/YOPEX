# Vercel Deployment Handleiding

Deze handleiding helpt je om de YOPEX website te deployen naar Vercel en te koppelen aan je TransIP domein.

## Stap 1: Vercel Project Setup

### A. Installeer Vercel CLI (optioneel, maar handig)
```bash
npm install -g vercel
```

### B. Deploy naar Vercel
Kies één van deze opties:

**Optie 1: Via Vercel Dashboard (Gemakkelijkst)**
1. Ga naar [vercel.com](https://vercel.com) en log in
2. Klik op "Add New..." → "Project"
3. Importeer je Git repository (GitHub/GitLab/Bitbucket)
4. Vercel detecteert automatisch de Vite configuratie
5. Klik op "Deploy"

**Optie 2: Via CLI**
```bash
vercel
```
Volg de prompts om je project te linken of een nieuw project te maken.

## Stap 2: Environment Variables Toevoegen in Vercel

1. Ga naar je project in het Vercel Dashboard
2. Klik op "Settings" → "Environment Variables"
3. Voeg de volgende variabelen toe voor **alle environments** (Production, Preview, Development):

| Variable Name | Value |
|--------------|-------|
| `VITE_SUPABASE_URL` | `https://erdlhjilcodaumzkchyk.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVyZGxoamlsY29kYXVtemtjaHlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3NTY1MDUsImV4cCI6MjA4MDMzMjUwNX0.gY15bBd_5iyY42bX9X9T8esZK9Uf0eC3xZpIRWbG3mU` |
| `HUBSPOT_API_KEY` | `eu1-1b35-c5b5-4a58-b9c9-a896634c4452` |
| `RESEND_API_KEY` | `re_PKW37UKH_HjgfQLZWVuGxkvgLvq1PdnBd` |

**Let op:** Deze keys zijn nu zichtbaar in deze documentatie. Overweeg om deze te regenereren na deployment voor extra beveiliging.

4. Klik op "Save" bij elke variabele
5. Klik op "Redeploy" om de nieuwe environment variables actief te maken

## Stap 3: Custom Domein Koppelen in Vercel

1. Ga in Vercel naar je project → "Settings" → "Domains"
2. Voer je domein in (bijvoorbeeld: `yopex.nl` of `www.yopex.nl`)
3. Klik op "Add"

Vercel geeft je nu de DNS instellingen die je nodig hebt.

## Stap 4: DNS Instellingen in TransIP

Log in op je TransIP account en ga naar je domein DNS instellingen:

### Voor Root Domein (yopex.nl)

**A Record:**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600
```

### Voor WWW Subdomain (www.yopex.nl)

**CNAME Record:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

### Optioneel: Redirect www naar root (of andersom)

In Vercel → Settings → Domains kun je kiezen:
- Redirect `www.yopex.nl` → `yopex.nl`
- Of redirect `yopex.nl` → `www.yopex.nl`

## Stap 5: SSL Certificaat (Automatisch)

Vercel installeert automatisch een gratis SSL certificaat (Let's Encrypt) zodra de DNS settings zijn gepropageerd.

Dit kan 24-48 uur duren, maar meestal binnen een paar minuten.

## Stap 6: Verificatie

1. Wacht tot DNS propagatie compleet is (check via [whatsmydns.net](https://www.whatsmydns.net/))
2. Bezoek je domein: `https://yopex.nl`
3. Test alle pagina's en functionaliteit:
   - Contact formulier
   - Offerte aanvraag
   - Analytics tracking
   - Admin dashboard
   - Supabase connectie

## Extra Configuratie (Optioneel)

### Edge Functions (als je deze gebruikt)
De Supabase Edge Functions blijven op Supabase draaien. Deze hoeven niet naar Vercel verhuisd te worden.

### Redirects
Als je oude URLs wilt redirecten naar nieuwe URLs, voeg deze toe aan `vercel.json`:
```json
{
  "redirects": [
    {
      "source": "/oude-url",
      "destination": "/nieuwe-url",
      "permanent": true
    }
  ]
}
```

### Custom Headers
Extra security headers zijn al geconfigureerd in `vercel.json`, maar je kunt meer toevoegen indien nodig.

## Troubleshooting

### Domein werkt niet
- Check DNS propagatie via whatsmydns.net
- Controleer of de A en CNAME records correct zijn
- Wacht 24-48 uur voor volledige propagatie

### Build Errors
- Check of alle environment variables zijn toegevoegd
- Controleer build logs in Vercel Dashboard
- Test lokaal met `npm run build`

### Supabase Connectie Werkt Niet
- Verifieer dat VITE_SUPABASE_URL en VITE_SUPABASE_ANON_KEY correct zijn ingesteld
- Check Supabase project settings voor CORS configuratie
- Voeg Vercel domein toe aan allowed origins in Supabase

### Analytics Werkt Niet
- Controleer of API keys correct zijn ingesteld in Vercel
- Check browser console voor errors
- Verifieer Supabase RLS policies

## Deployment Updates

Na changes in je code:

**Via Git:**
```bash
git add .
git commit -m "Update beschrijving"
git push
```
Vercel deployed automatisch bij elke push naar je main/master branch.

**Via CLI:**
```bash
vercel --prod
```

## Support

- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support
- TransIP Support: https://www.transip.nl/contact/

## Checklist

- [ ] Vercel project aangemaakt
- [ ] Environment variables toegevoegd in Vercel
- [ ] Project succesvol deployed
- [ ] Custom domein toegevoegd in Vercel
- [ ] A record toegevoegd in TransIP
- [ ] CNAME record toegevoegd in TransIP
- [ ] DNS propagatie voltooid
- [ ] SSL certificaat actief
- [ ] Website bereikbaar via domein
- [ ] Alle functionaliteit getest
- [ ] Contact formulier werkt
- [ ] Offerte aanvraag werkt
- [ ] Admin dashboard toegankelijk
- [ ] Analytics werkt
