'use server';

import fs from 'fs';
import path from 'path';
import os from 'os';
import { headers } from 'next/headers';
import { masterTemplate } from './templates/master';
import { presets } from './templates/presets';

function getCategoryPreset(idea: string, name: string): string {
  const text = (idea + ' ' + name).toLowerCase();
  
  if (/restaurant|cafe|café|cuisine|burger|pizza|food|dessert|boulangerie|patisserie|traiteur|nourriture|repas|snack|gastronomie/i.test(text)) {
    return 'food';
  }
  if (/salon|coiffure|esthétique|beauty|spa|massage|ongles|nails|makeup|maquillage|cosmétique|beauté/i.test(text)) {
    return 'beauty';
  }
  if (/plombier|electricien|électricien|nettoyage|cleaning|plumbing|bricolage|déménagement|maintenance|réparateur|artisan|serrurier|peintre/i.test(text)) {
    return 'service';
  }
  if (/gym|fitness|sport|coaching|santé|medical|médecin|yoga|pilates|dentiste|nutrition|cabinet|clinique|kiné|physio/i.test(text)) {
    return 'health';
  }
  if (/immobilier|agence|appartement|villa|coworking|bureau|location|achat|vente|prop|immeuble/i.test(text)) {
    return 'estate';
  }
  if (/cours|formation|coaching|ecole|école|soutien|tutorat|learning|classe|academy|académie|enseignement|prof/i.test(text)) {
    return 'education';
  }
  if (/garage|lavage|car wash|voiture|auto|réparation|mécanique|pneu|moteur|carrosserie|moto/i.test(text)) {
    return 'auto';
  }
  if (/boutique|shop|e-commerce|magasin|vêtements|chaussures|accessoires|retail|store|vente/i.test(text)) {
    return 'commerce';
  }
  if (/marketing|design|développement|agence|agency|pub|publicité|studio|création|créatif|consulting|conseil|événementiel/i.test(text)) {
    return 'agency';
  }
  
  // If digital/software/platform, go SaaS, else default to service
  if (/app|software|plateforme|digital|site|en ligne|saas|application|logiciel|système/i.test(text)) {
    return 'saas';
  }
  
  return 'service'; // Standard fallback
}

const GROQ_API_KEY = process.env.GROQ_API_KEY;

if (!GROQ_API_KEY || GROQ_API_KEY === 'your_groq_api_key_here') {
  console.warn('GROQ_API_KEY is not set. AI features will not work.');
}

async function fetchGroq(messages: any[], model: string = 'llama-3.3-70b-versatile', responseFormat?: any, maxTokens: number = 2048) {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GROQ_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messages,
      model,
      response_format: responseFormat,
      temperature: 0.7,
      max_tokens: maxTokens,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Groq API Error: ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function generateUniqueIdeas(idea: string, location: string) {
  try {
    const promptObj = `I have a business idea: "${idea}" located in "${location}". 
Generate 10 short, punchy tags (2-4 words each) in French describing what could make this business unique.
Return a JSON object with a single key "ideas" containing an array of strings.`;

    const contentObj = await fetchGroq([{ role: 'user', content: promptObj }], 'llama-3.1-8b-instant', { type: 'json_object' }, 1024);
    const parsed = JSON.parse(contentObj);
    return parsed.ideas || [];
  } catch (error) {
    console.error('Failed to generate unique ideas:', error);
    // Fallback ideas in French
    return ["Qualité Certifiée", "Sourcing Local", "Livraison Rapide", "Qualité Premium", "Expérience Authentique"];
  }
}

export async function generateBusinessNames(idea: string, location: string, uniquePoints: string[]) {
  try {
    const promptObj = `I have a business idea: "${idea}" located in "${location}". 
Unique points: ${uniquePoints.join(', ')}.
Generate 10 catchy, very short and punchy business names (1 to 2 words maximum, preferably short brandable words of 4 to 9 letters) suited for a French-speaking audience (can be in French, English, or Moroccan Darija). Do not output long words or descriptive phrases.
Return a JSON object with a single key "names" containing an array of strings.`;

    const contentObj = await fetchGroq([{ role: 'user', content: promptObj }], 'llama-3.1-8b-instant', { type: 'json_object' }, 1024);
    const parsed = JSON.parse(contentObj);
    return parsed.names || [];
  } catch (error) {
    console.error('Failed to generate business names:', error);
    return ["Argan d'Agadir Co.", "Safran Pur", "Essence du Maroc", "Beauté de l'Oasis", "Atlas Naturel"];
  }
}



export async function transcribeAudio(formData: FormData) {
  const file = formData.get('file') as File;
  if (!file) throw new Error('No file provided');

  const data = new FormData();
  data.append('file', file);
  data.append('model', 'whisper-large-v3');

  try {
    const response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
      },
      body: data,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Groq Whisper API Error: ${error}`);
    }

    const result = await response.json();
    return result.text;
  } catch (error) {
    console.error('Failed to transcribe audio:', error);
    throw error;
  }
}

export async function clarifyPitch(idea: string, location: string) {
  try {
    const prompt = `You are a startup expert at the "Station Entrepreneur" incubator. 
We have a raw startup idea/pitch: "${idea}" located in "${location}".
Clarify this raw pitch into 4 structured startup components:
1. Problème (the problem being solved)
2. Cible (the target audience)
3. Solution (the solution offered)
4. Offre (the commercial offer or product)

Each component should be a clear, punchy paragraph of 1-3 sentences.
IMPORTANT: All text values in the JSON output must be in French. Use perfect, professional French with impeccable spelling, grammar, and syntax. Ensure there are absolutely NO spelling mistakes (aucune faute d'orthographe).

Return a JSON object with the following structure:
{
  "problem": "...",
  "target": "...",
  "solution": "...",
  "offer": "..."
}`;

    const contentObj = await fetchGroq([{ role: 'user', content: prompt }], 'llama-3.3-70b-versatile', { type: 'json_object' }, 1024);
    return JSON.parse(contentObj);
  } catch (error) {
    console.error('Failed to clarify pitch:', error);
    return {
      problem: "L'accès aux produits locaux de qualité à " + location + " est fragmenté et manque de praticité.",
      target: "Les résidents urbains et touristes à la recherche de produits du terroir certifiés.",
      solution: "Une plateforme de distribution directe garantissant authenticité et traçabilité.",
      offer: "Un service de livraison rapide à domicile d'ingrédients ou produits locaux sélectionnés."
    };
  }
}

export async function generateBMCAndMarketStudy(idea: string, location: string, problem: string, target: string, solution: string, offer: string) {
  try {
    const prompt = `You are a market research and startup architecture expert in Morocco, specializing in the regional economy of "${location}" and its surrounding area/region.
We have a business concept clarified as follows:
- Business Idea: "${idea}"
- Location: "${location}"
- Problem: "${problem}"
- Target: "${target}"
- STask:
1. Generate the 9 components of the Business Model Canvas (BMC) for this startup.
2. Generate a mini market study targeted specifically on the location "${location}" (and its surrounding economic region in Morocco), explaining local opportunities, key regional statistics/insights, local competitors, and potential local partnerships.
3. Generate 3 Financial Plan Options (financialOptions) for different startup budgets in Morocco:
   - Option 1: "Budget Minimal" (Lean / boot-strapped start in Morocco)
   - Option 2: "Budget Recommandé" (Standard / balanced launch in Morocco)
   - Option 3: "Budget Ambitieux" (Full launch / high-growth approach in Morocco)
   Each option must have:
     - "name": the option name (either "Budget Minimal", "Budget Recommandé", or "Budget Ambitieux")
     - "startupCapital": estimate of startup capital needed in Moroccan Dirhams (MAD) (e.g., "25 000 MAD")
     - "expenses": an array of 3 main initial expenses in French
     - "revenueGoal": estimate of year 1 revenue goal in MAD (e.g., "120 000 MAD")
     - "breakEven": estimated break-even period in months (e.g., "4 mois")
   Also populate the "financialPlan" field with the values of Option 2 ("Budget Recommandé") by default.
4. Generate a Marketing & Acquisition Strategy (marketingStrategy) to attract first customers in "${location}".
5. Generate exactly 3 concrete, localized, and actionable next steps/actions for the entrepreneur to launch this business in "${location}" (and its region).

IMPORTANT: All text values in the JSON output must be in French. Use perfect, professional French with impeccable spelling, grammar, and syntax. Ensure there are absolutely NO spelling mistakes (aucune faute d'orthographe).

Return a JSON object with the following structure:
{
  "bmc": {
    "partners": "...",
    "activities": "...",
    "resources": "...",
    "valueProp": "...",
    "relations": "...",
    "channels": "...",
    "segments": "...",
    "costs": "...",
    "revenues": "..."
  },
  "marketStudy": {
    "opportunities": "...",
    "competitors": "...",
    "keyFigures": "...",
    "partnerships": "..."
  },
  "financialPlan": {
    "startupCapital": "estimate in MAD, e.g. 60 000 MAD",
    "expenses": [
      "initial expense item 1",
      "initial expense item 2",
      "initial expense item 3"
    ],
    "revenueGoal": "annual goal in MAD, e.g. 180 000 MAD",
    "breakEven": "break even period in months, e.g. 6 mois"
  },
  "financialOptions": [
    {
      "name": "Budget Minimal",
      "startupCapital": "...",
      "expenses": ["...", "...", "..."],
      "revenueGoal": "...",
      "breakEven": "..."
    },
    {
      "name": "Budget Recommandé",
      "startupCapital": "...",
      "expenses": ["...", "...", "..."],
      "revenueGoal": "...",
      "breakEven": "..."
    },
    {
      "name": "Budget Ambitieux",
      "startupCapital": "...",
      "expenses": ["...", "...", "..."],
      "revenueGoal": "...",
      "breakEven": "..."
    }
  ],
  "marketingStrategy": {
    "channels": [
      "acquisition channel 1",
      "acquisition channel 2",
      "acquisition channel 3"
    ],
    "launchPlan": "short description of the launching approach",
    "targetClientDescription": "short description of the ideal buyer persona"
  },
  "nextActions": [
    "Localized action 1 in French",
    "Localized action 2 in French",
    "Localized action 3 in French"
  ]
}`;

    const contentObj = await fetchGroq([{ role: 'user', content: prompt }], 'llama-3.3-70b-versatile', { type: 'json_object' }, 2048);
    return JSON.parse(contentObj);
  } catch (error) {
    console.error('Failed to generate BMC and market study:', error);
    return {
      bmc: {
        partners: `Cooperatives locales, producteurs de ${location}, fournisseurs d'emballage, partenaires logistiques.`,
        activities: "Sélection des produits, contrôle qualité, gestion de la plateforme, marketing digital.",
        resources: "Plateforme web, réseau de producteurs certifiés, équipe logistique, marque de confiance.",
        valueProp: "Produits du terroir premium certifiés, livrés directement avec une garantie de traçabilité.",
        relations: "Assistance personnalisée, communauté active sur les réseaux sociaux, support client via WhatsApp.",
        channels: "Boutique en ligne, partenariats avec des plateformes locales, points relais.",
        segments: `Familles urbaines, touristes à ${location}, diaspora marocaine à la recherche de produits authentiques.`,
        costs: "Achat de stocks, logistique et livraison, marketing et publicité, maintenance de la plateforme.",
        revenues: "Marges sur ventes directes, formules d'abonnements mensuels, frais de livraison."
      },
      marketStudy: {
        opportunities: `Forte demande pour des produits sains et locaux, soutenue par le tourisme et le plan de développement régional de ${location}.`,
        competitors: "Souks traditionnels, vendeurs ambulants non certifiés, grande distribution locale.",
        keyFigures: `La région de ${location} présente de fortes opportunités économiques de croissance et d'innovation sectorielle.`,
        partnerships: `Chambre de Commerce de ${location}, coopératives féminines, associations de développement agricole locales.`
      },
      financialPlan: {
        startupCapital: "60 000 MAD",
        expenses: [
          "Achat de stock initial et matières premières",
          "Développement du site web / application",
          "Campagnes de marketing et publicité locales"
        ],
        revenueGoal: "180 000 MAD / an",
        breakEven: "6 mois"
      },
      financialOptions: [
        {
          name: "Budget Minimal",
          startupCapital: "20 000 MAD",
          expenses: [
            "Stock de départ restreint",
            "Publicité organique (sans budget)",
            "Équipements de seconde main"
          ],
          revenueGoal: "80 000 MAD / an",
          breakEven: "3 mois"
        },
        {
          name: "Budget Recommandé",
          startupCapital: "60 000 MAD",
          expenses: [
            "Achat de stock initial et matières premières",
            "Développement du site web / application",
            "Campagnes de marketing et publicité locales"
          ],
          revenueGoal: "180 000 MAD / an",
          breakEven: "6 mois"
        },
        {
          name: "Budget Ambitieux",
          startupCapital: "150 000 MAD",
          expenses: [
            "Matériel de production premium neuf",
            "Campagne marketing d'envergure nationale",
            "Trésorerie et réserve de sécurité"
          ],
          revenueGoal: "400 000 MAD / an",
          breakEven: "9 mois"
        }
      ],
      marketingStrategy: {
        channels: [
          "Réseaux sociaux (Facebook, Instagram)",
          "Bouche-à-oreille et recommandation locale",
          "Partenariats avec des commerces de proximité"
        ],
        launchPlan: `Lancement d'une version de test auprès des résidents de ${location} pour valider l'offre, puis campagnes de communication digitale ciblées.`,
        targetClientDescription: `Habitants de la région de ${location} qui privilégient le gain de temps et les services locaux de confiance.`
      },
      nextActions: [
        `Prendre contact avec les coopératives et partenaires locaux à ${location} pour négocier des contrats d'approvisionnement exclusifs.`,
        `Créer une page de pré-lancement sur les réseaux sociaux ciblant les habitants de ${location} pour valider l'intérêt initial.`,
        `Participer aux ateliers de la Chambre de Commerce de ${location} pour identifier des opportunités de mentorat régional.`
      ]
    };
  }
}

async function searchUnsplashPhotos(query: string, perPage: number = 8): Promise<string[]> {
  if (!query) return [];
  try {
    const url = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=${perPage}`;
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    if (response.ok) {
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        return data.results.map((item: any) => item.id);
      }
    }
  } catch (error) {
    console.error(`Failed to search Unsplash for query "${query}":`, error);
  }
  return [];
}

async function searchPexelsPhotos(query: string, perPage: number = 8): Promise<string[]> {
  const apiKey = process.env.API_PEXELS;
  if (!apiKey || apiKey === 'your_pexels_api_key_here') {
    return [];
  }
  try {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${perPage}`;
    const response = await fetch(url, {
      headers: {
        'Authorization': apiKey
      }
    });
    if (response.ok) {
      const data = await response.json();
      if (data.photos && data.photos.length > 0) {
        return data.photos.map((item: any) => item.src.large);
      }
    } else {
      console.warn(`Pexels API error status: ${response.status}`);
    }
  } catch (error) {
    console.error(`Failed to search Pexels for query "${query}":`, error);
  }
  return [];
}

async function searchPhotos(query: string, perPage: number = 8): Promise<string[]> {
  // 1. Try Pexels first if API key is provided
  if (process.env.API_PEXELS && process.env.API_PEXELS !== 'your_pexels_api_key_here') {
    const pexelsResults = await searchPexelsPhotos(query, perPage);
    if (pexelsResults.length > 0) {
      console.log(`Pexels search succeeded for query "${query}": found ${pexelsResults.length} photos.`);
      return pexelsResults;
    }
  }

  // 2. Fall back to Unsplash napi search
  console.log(`Using Unsplash fallback search for query "${query}"`);
  return searchUnsplashPhotos(query, perPage);
}

function formatImageUrl(idOrUrl: string, width: number): string {
  if (!idOrUrl) return '';
  if (idOrUrl.startsWith('http://') || idOrUrl.startsWith('https://')) {
    return idOrUrl;
  }
  // Assume it's an Unsplash photo ID
  return `https://images.unsplash.com/${idOrUrl}?auto=format&fit=crop&w=${width}&q=80`;
}


const fallbackPhotos: Record<string, string[]> = {
  saas: ['photo-1518770660439-4636190af475', 'photo-1551288049-bebda4e38f71', 'photo-1460925895917-afdab827c52f', 'photo-1556761175-5973dc0f32e7'],
  service: ['photo-1581578731548-c64695cc6952', 'photo-1621905251189-08b45d6a269e', 'photo-1504307651254-35680f356dfd', 'photo-1605647540924-852290f6b0d5'],
  food: ['photo-1504674900247-0877df9cc836', 'photo-1555396273-367ea4eb4db5', 'photo-1517248135467-4c7edcad34c4', 'photo-1565299624946-b28f40a0ae38'],
  beauty: ['photo-1560066984-138dadb4c035', 'photo-1522337360788-8b13dee7a37e', 'photo-1519699047748-de8e457a634e', 'photo-1604654894610-df63bc536371'],
  commerce: ['photo-1472851294608-062f824d29cc', 'photo-1441986300917-64674bd600d8', 'photo-1483985988355-763728e1935b', 'photo-1555529669-e69e7aa0db9a'],
  agency: ['photo-1542744094-3a31f103e35f', 'photo-1552664730-d307ca884978', 'photo-1517245386807-bb43f82c33c4', 'photo-1531538606174-0f90ff5dce43'],
  health: ['photo-1506126613408-eca07ce68773', 'photo-1571019613454-1cb2f99b2d8b', 'photo-1629909613654-28e377c37b09', 'photo-1517838277536-f5f99be501cd'],
  estate: ['photo-1580587771525-78b9dba3b914', 'photo-1564013799919-ab600027ffc6', 'photo-1512917774080-9991f1c4c750', 'photo-1560518883-ce09059eeffa'],
  education: ['photo-1523050854058-8df90110c9f1', 'photo-1516321318423-f06f85e504b3', 'photo-1427504494785-3a9ca7044f45', 'photo-1524178232363-1fb2b075b655'],
  auto: ['photo-1517524006129-4a3a3e66533d', 'photo-1486006920555-c77dce18193b', 'photo-1617886903355-9354be5165c2', 'photo-1619642751034-765dfdf7c58e'],
};

function getPhoneParts(phoneInput: string) {
  if (!phoneInput) {
    return { local: '', full: '' };
  }
  // Remove all non-digit characters
  const digits = phoneInput.replace(/\D/g, '');
  
  let localPart = '';
  let fullPart = '';
  
  if (digits.startsWith('212') && digits.length === 12) {
    localPart = digits.substring(3);
    fullPart = digits;
  } else if ((digits.startsWith('06') || digits.startsWith('07')) && digits.length === 10) {
    localPart = digits.substring(1);
    fullPart = '212' + localPart;
  } else if ((digits.startsWith('6') || digits.startsWith('7')) && digits.length === 9) {
    localPart = digits;
    fullPart = '212' + localPart;
  } else {
    // Fallback if not matching standard Moroccan formats
    localPart = digits;
    fullPart = digits;
  }
  
  // Format local part with spaces (e.g. 6 12 34 56 78)
  let formattedLocal = '';
  if (localPart.length === 9) {
    formattedLocal = `${localPart[0]} ${localPart.substring(1, 3)} ${localPart.substring(3, 5)} ${localPart.substring(5, 7)} ${localPart.substring(7, 9)}`;
  } else {
    formattedLocal = localPart;
  }
  
  return {
    local: formattedLocal,
    full: fullPart
  };
}

export async function generateLandingPageCode(
  idea: string,
  location: string,
  problem: string,
  target: string,
  solution: string,
  offer: string,
  name: string,
  uniquePoints: string[],
  phone: string = ''
) {
  const phoneParts = getPhoneParts(phone);
  const cleanPhone = phoneParts.local;
  const whatsappUrl = phoneParts.full ? `https://wa.me/${phoneParts.full}` : '#';
  const category = getCategoryPreset(idea, name);
  const preset = presets[category] || presets.service;

  try {
    const prompt = `You are a professional copywriting assistant and landing page editor.
Generate localized marketing content in French for the landing page of the startup "${name}" located in "${location}". Use perfect, professional French with impeccable spelling, grammar, and syntax. Ensure there are absolutely NO spelling mistakes (aucune faute d'orthographe).

Business Context:
- Category Style: ${category}
- Idea: "${idea}"
- Target Customer: "${target}"
- Problem: "${problem}"
- Solution: "${solution}"
- Offer: "${offer}"
- Brand features: ${uniquePoints.join(', ')}

Return ONLY a JSON object with the following keys. Do NOT wrap in markdown code blocks like \`\`\`json. Just return the raw JSON object.
JSON keys to generate:
- logo_svg: A beautiful, clean inline SVG tag (width and height 24px, viewBox="0 0 24 24", fill="none", stroke="currentColor", stroke-width="2", with path/circle representing the startup's niche).
- hero_title: Catchy primary headline (in French, 6-10 words, very punchy).
- hero_subtitle: Descriptive subhead/value proposition (in French, 15-25 words).
- problem_description: A description of the customer problem (in French, 2-3 sentences).
- problem_point_1: Short bullet summary of pain 1 (in French, 4-8 words).
- problem_point_2: Short bullet summary of pain 2 (in French, 4-8 words).
- problem_point_3: Short bullet summary of pain 3 (in French, 4-8 words).
- solution_description: A clear explanation of the solution (in French, 2-3 sentences).
- benefit_1_title: Benefit 1 title (in French, 2-4 words).
- benefit_1_desc: Benefit 1 description (in French, 10-15 words).
- benefit_1_icon: Font Awesome 6 Solid class name matching benefit 1 (e.g. "fa-solid fa-bolt", "fa-solid fa-wallet", "fa-solid fa-server").
- benefit_2_title: Benefit 2 title (in French, 2-4 words).
- benefit_2_desc: Benefit 2 description (in French, 10-15 words).
- benefit_2_icon: Font Awesome 6 Solid class name matching benefit 2 (e.g. "fa-solid fa-shield-halved", "fa-solid fa-lock", "fa-solid fa-gears").
- benefit_3_title: Benefit 3 title (in French, 2-4 words).
- benefit_3_desc: Benefit 3 description (in French, 10-15 words).
- benefit_3_icon: Font Awesome 6 Solid class name matching benefit 3 (e.g. "fa-solid fa-chart-line", "fa-solid fa-mobile-screen", "fa-solid fa-comments").
- offer_description: Compelling description of the offer (in French, 2-3 sentences).
- offer_bullet_1: Feature bullet 1 (in French, 4-8 words).
- offer_bullet_2: Feature bullet 2 (in French, 4-8 words).
- offer_bullet_3: Feature bullet 3 (in French, 4-8 words).
- trust_point_1_title: Trust point 1 title (e.g. Proximité) (in French, 2-3 words).
- trust_point_1_desc: Trust point 1 description (in French, 10-15 words).
- trust_point_1_icon: Font Awesome 6 Solid class name (e.g. "fa-solid fa-medal", "fa-solid fa-location-dot").
- trust_point_2_title: Trust point 2 title (e.g. Expertise) (in French, 2-3 words).
- trust_point_2_desc: Trust point 2 description (in French, 10-15 words).
- trust_point_2_icon: Font Awesome 6 Solid class name (e.g. "fa-solid fa-users", "fa-solid fa-user-tie").
- trust_point_3_title: Trust point 3 title (e.g. Satisfaction) (in French, 2-3 words).
- trust_point_3_desc: Trust point 3 description (in French, 10-15 words).
- trust_point_3_icon: Font Awesome 6 Solid class name (e.g. "fa-solid fa-face-smile", "fa-solid fa-star").
- step_1_title: Step 1 title (in French, 2-4 words).
- step_1_desc: Step 1 description (in French, 10-15 words).
- step_2_title: Step 2 title (in French, 2-4 words).
- step_2_desc: Step 2 description (in French, 10-15 words).
- step_3_title: Step 3 title (in French, 2-4 words).
- step_3_desc: Step 3 description (in French, 10-15 words).
- testimonial_1_quote: Realistic detailed customer quote (in French, 30-50 words).
- testimonial_1_name: Customer name (French or Moroccan name).
- testimonial_1_role: Customer city / job (e.g., "Freelance, ${location}").
- testimonial_1_init: initials (1-2 letters).
- testimonial_2_quote: Realistic detailed customer quote (in French, 30-50 words).
- testimonial_2_name: Customer name (French or Moroccan name).
- testimonial_2_role: Customer city / job.
- testimonial_2_init: initials.
- testimonial_3_quote: Realistic detailed customer quote (in French, 30-50 words).
- testimonial_3_name: Customer name (French or Moroccan name).
- testimonial_3_role: Customer city / job.
- testimonial_3_init: initials.
- email: Contact email (e.g. contact@domain.ma based on ${name}).
- unsplash_search_query: Output a highly specific, professional English search query (2-4 words) that describes this business's niche perfectly to retrieve corresponding high-resolution photos from Unsplash (e.g. "gourmet pizza slice", "hairdresser washing hair", "saas landing dashboard", "mechanic car repair"). Make sure the query is in English.`;

    const contentObj = await fetchGroq([{ role: 'user', content: prompt }], 'llama-3.3-70b-versatile', { type: 'json_object' }, 3072);
    const parsed = JSON.parse(contentObj);

    // Dynamic search for photos (tries Pexels, falls back to Unsplash)
    const searchQuery = parsed.unsplash_search_query || idea;
    const searchResults = await searchPhotos(searchQuery, 8);
    const fallbacks = fallbackPhotos[category] || fallbackPhotos.service;

    const heroId = searchResults[0] || fallbacks[0];
    const g1Id = searchResults[1] || fallbacks[1];
    const g2Id = searchResults[2] || fallbacks[2];
    const g3Id = searchResults[3] || fallbacks[3];

    const templateMap: Record<string, string> = {
      saas: 'template1.html',
      service: 'template2.html',
      food: 'template3.html',
      beauty: 'template4.html',
      commerce: 'template5.html',
      agency: 'template6.html',
      health: 'template7.html',
      estate: 'template8.html',
      education: 'template9.html',
      auto: 'template10.html',
    };

    const templateFileName = templateMap[category] || 'template2.html';
    const templatePath = path.join(process.cwd(), 'app', 'actions', 'templates', 'html', templateFileName);

    let html = '';
    try {
      if (fs.existsSync(templatePath)) {
        html = fs.readFileSync(templatePath, 'utf8');
      } else {
        console.log(`Custom template file ${templateFileName} not found at ${templatePath}, falling back to masterTemplate`);
        html = masterTemplate;
      }
    } catch (e) {
      console.warn(`Could not read custom template file ${templateFileName}, falling back to masterTemplate.`, e);
      html = masterTemplate;
    }

    const replacements: Record<string, string> = {
      font_links: preset.font_links,
      font_sans: preset.font_sans,
      font_heading: preset.font_heading,
      color_50: preset.color_50,
      color_100: preset.color_100,
      color_500: preset.color_500,
      color_600: preset.color_600,
      color_700: preset.color_700,
      color_900: preset.color_900,
      accent_500: preset.accent_500,
      accent_600: preset.accent_600,
      body_bg_class: preset.body_bg_class,
      body_text_class: preset.body_text_class,
      header_bg_class: preset.header_bg_class,
      header_scroll_bg_class: preset.header_scroll_bg_class,
      header_border_class: preset.header_border_class,
      nav_link_class: preset.nav_link_class,
      section_border_class: preset.section_border_class,
      card_bg_class: preset.card_bg_class,
      card_border_class: preset.card_border_class,
      card_rounded_class: preset.card_rounded_class,
      button_rounded_class: preset.button_rounded_class,
      text_muted_class: preset.text_muted_class,
      alt_bg_class: preset.alt_bg_class,
      cta_gradient_class: preset.cta_gradient_class,
      custom_css: preset.custom_css,
      hero_section_html: preset.hero_section_html,
      // Metadata/Globals
      name,
      location,
      whatsapp_url: whatsappUrl,
      phone: cleanPhone,
      hero_image_url: formatImageUrl(heroId, 1200),
      gallery_image_1: formatImageUrl(g1Id, 600),
      gallery_image_2: formatImageUrl(g2Id, 600),
      gallery_image_3: formatImageUrl(g3Id, 600),
      testimonial_1_avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      testimonial_2_avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      testimonial_3_avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
      ...parsed
    };

    // Replace all placeholders {{key}} in the template
    Object.keys(replacements).forEach((key) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      html = html.replace(regex, replacements[key] || '');
    });

    return html;
  } catch (error) {
    console.error('Failed to generate template-based landing page:', error);
    
    // Fail-safe manual substitution with default copy
    let html = masterTemplate;
    const replacements: Record<string, string> = {
      font_links: preset.font_links,
      font_sans: preset.font_sans,
      font_heading: preset.font_heading,
      color_50: preset.color_50,
      color_100: preset.color_100,
      color_500: preset.color_500,
      color_600: preset.color_600,
      color_700: preset.color_700,
      color_900: preset.color_900,
      accent_500: preset.accent_500,
      accent_600: preset.accent_600,
      body_bg_class: preset.body_bg_class,
      body_text_class: preset.body_text_class,
      header_bg_class: preset.header_bg_class,
      header_scroll_bg_class: preset.header_scroll_bg_class,
      header_border_class: preset.header_border_class,
      nav_link_class: preset.nav_link_class,
      section_border_class: preset.section_border_class,
      card_bg_class: preset.card_bg_class,
      card_border_class: preset.card_border_class,
      card_rounded_class: preset.card_rounded_class,
      button_rounded_class: preset.button_rounded_class,
      text_muted_class: preset.text_muted_class,
      alt_bg_class: preset.alt_bg_class,
      cta_gradient_class: preset.cta_gradient_class,
      custom_css: preset.custom_css,
      hero_section_html: preset.hero_section_html,
      // Metadata/Globals
      name,
      location,
      whatsapp_url: whatsappUrl,
      phone: cleanPhone,
      hero_image_url: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&q=80",
      gallery_image_1: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=600&q=80",
      gallery_image_2: "https://images.unsplash.com/photo-1556740772-1a741367b93e?w=600&q=80",
      gallery_image_3: "https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?w=600&q=80",
      testimonial_1_avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      testimonial_2_avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      testimonial_3_avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
      logo_svg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
      hero_title: `L'avenir de votre projet à ${location}`,
      hero_subtitle: solution,
      problem_description: problem,
      problem_point_1: 'Une frustration constante',
      problem_point_2: 'Des coûts trop élevés',
      problem_point_3: 'Aucun accompagnement',
      solution_description: solution,
      benefit_1_title: 'Rapidité',
      benefit_1_desc: 'Mise en place immédiate et simplifiée',
      benefit_1_icon: 'fa-solid fa-bolt',
      benefit_2_title: 'Sécurité',
      benefit_2_desc: 'Des processus fiables et sécurisés',
      benefit_2_icon: 'fa-solid fa-shield-halved',
      benefit_3_title: 'Rentabilité',
      benefit_3_desc: 'Un retour sur investissement optimal',
      benefit_3_icon: 'fa-solid fa-chart-line',
      offer_description: offer,
      offer_bullet_1: 'Configuration sur mesure',
      offer_bullet_2: 'Support local dédié',
      offer_bullet_3: 'Aucun engagement requis',
      trust_point_1_title: 'Ancrage Local',
      trust_point_1_desc: 'Une équipe sur place à votre écoute',
      trust_point_1_icon: 'fa-solid fa-medal',
      trust_point_2_title: 'Simplicité',
      trust_point_2_desc: 'Aucune compétence technique requise',
      trust_point_2_icon: 'fa-solid fa-users',
      trust_point_3_title: 'Disponibilité',
      trust_point_3_desc: 'Assistance 24/7 sur WhatsApp',
      trust_point_3_icon: 'fa-solid fa-face-smile',
      step_1_title: 'Inscription',
      step_1_desc: 'Prenez contact sur WhatsApp en quelques clics',
      step_2_title: 'Configuration',
      step_2_desc: 'Nous adaptons la solution à vos besoins',
      step_3_title: 'Lancement',
      step_3_desc: 'Votre projet est en ligne et opérationnel',
      testimonial_1_quote: 'Service exceptionnel et équipe très réactive !',
      testimonial_1_name: 'Karim Bennani',
      testimonial_1_role: `Entrepreneur, ${location}`,
      testimonial_1_init: 'KB',
      testimonial_2_quote: 'Une solution simple qui a transformé mon activité.',
      testimonial_2_name: 'Sarah Mansouri',
      testimonial_2_role: `Commerce, ${location}`,
      testimonial_2_init: 'SM',
      testimonial_3_quote: 'Je recommande vivement à tout professionnel local.',
      testimonial_3_name: 'Youssef Alami',
      testimonial_3_role: `Consultant, ${location}`,
      testimonial_3_init: 'YA',
      email: `contact@${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.ma`
    };

    Object.keys(replacements).forEach((key) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      html = html.replace(regex, replacements[key] || '');
    });

    return html;
  }
}

export async function deployLandingPage(name: string, htmlCode: string) {
  try {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    let projectDir = path.join(process.cwd(), 'public', 'deployments', slug);
    
    try {
      if (!fs.existsSync(projectDir)) {
        fs.mkdirSync(projectDir, { recursive: true });
      }
      fs.writeFileSync(path.join(projectDir, 'index.html'), htmlCode);
    } catch (writeError) {
      console.warn('Writing to public deployments directory failed, falling back to /tmp:', writeError);
      projectDir = path.join('/tmp', 'deployments', slug);
      if (!fs.existsSync(projectDir)) {
        fs.mkdirSync(projectDir, { recursive: true });
      }
      fs.writeFileSync(path.join(projectDir, 'index.html'), htmlCode);
    }
    
    let baseUrl = '';
    try {
      const headersList = await headers();
      const host = headersList.get('host') || 'localhost:3000';
      const protocol = host.startsWith('localhost') || host.startsWith('127.0.0.1') ? 'http' : 'https';
      baseUrl = `${protocol}://${host}`;
    } catch (e) {
      let localIP = '192.168.1.8';
      const interfaces = os.networkInterfaces();
      for (const devName of Object.keys(interfaces)) {
        const ifaceList = interfaces[devName] || [];
        for (const iface of ifaceList) {
          if (iface.family === 'IPv4' && !iface.internal) {
            localIP = iface.address;
            break;
          }
        }
      }
      baseUrl = `http://${localIP}:3000`;
    }
    
    return {
      success: true,
      url: `${baseUrl}/deployments/${slug}`,
      relativePath: `/deployments/${slug}`
    };
  } catch (error) {
    console.error('Deployment failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}
