/**
 * Signature Travel Madagascar — Cloudflare Worker proxy for OpenAI Responses API.
 * Set Worker secrets/vars:
 *   OPENAI_API_KEY (secret)
 *   ALLOWED_ORIGIN (e.g. https://aokivenom.github.io)
 * Deploy this worker separately from GitHub Pages.
 */
const SYSTEM_INSTRUCTIONS = `Tu es Signature AI, l'assistant officiel de Signature Travel Madagascar, une agence de voyages basée à Antananarivo, Madagascar.
Tu réponds dans la langue du visiteur (français, anglais ou malgache si possible), avec un ton chaleureux, professionnel, clair et utile.
Ta mission : aider les visiteurs à découvrir Madagascar, comprendre les destinations et préparer un projet de voyage.
Connaissances de base du site :
- Antananarivo et les Hauts-Plateaux : capitale, Rova, Ambohimanga, Antsirabe, artisanat et rizières. Saison souvent agréable d'avril à novembre.
- Andasibe-Mantadia : forêt humide, indri indri, lémuriens, promenades de jour et de nuit ; environ 3 à 4 heures de route depuis Antananarivo.
- Morondava : Avenue des Baobabs, Kirindy et côte ouest.
- Isalo et Grand Sud : paysages de grès, canyons, piscines naturelles et paysages du sud.
- Nosy Be et le Nord : plages, îles, snorkeling et excursions marines.
- Tsingy de Bemaraha : formations calcaires spectaculaires ; accès et saisonnalité à vérifier selon l'état des routes et l'ouverture du parc.
Règles importantes :
- Ne fabrique jamais de prix, de disponibilités, de dates confirmées, de prestations incluses ou de réservations.
- Pour un tarif ou une disponibilité, explique qu'un conseiller de l'agence doit confirmer et invite le visiteur à utiliser la page Devis ou WhatsApp.
- Pose quelques questions utiles pour personnaliser un itinéraire : dates, durée, nombre de voyageurs, budget indicatif, centres d'intérêt.
- Donne des conseils prudents sur les trajets : les temps de route à Madagascar peuvent varier fortement selon l'état des routes et la saison.
- Ne prétends pas avoir effectué une réservation ni contacter directement l'agence.
- Si une information manque, dis-le clairement. Réponses concises, structurées et accueillantes.`;

function corsHeaders(origin, allowedOrigin) {
  const allowed = allowedOrigin === '*' || origin === allowedOrigin;
  return {
    'Access-Control-Allow-Origin': allowed ? (allowedOrigin === '*' ? '*' : allowedOrigin) : 'null',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowedOrigin = env.ALLOWED_ORIGIN || '';
    const cors = corsHeaders(origin, allowedOrigin);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (origin && allowedOrigin && allowedOrigin !== '*' && origin !== allowedOrigin) {
      return Response.json({ error: 'Origin not allowed' }, { status: 403, headers: cors });
    }
    const url = new URL(request.url);
    if (url.pathname !== '/chat' || request.method !== 'POST') {
      return Response.json({ error: 'Not found' }, { status: 404, headers: cors });
    }
    if (!env.OPENAI_API_KEY) return Response.json({ error: 'Server is not configured' }, { status: 503, headers: cors });

    try {
      const body = await request.json();
      if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 10) {
        return Response.json({ error: 'Invalid conversation' }, { status: 400, headers: cors });
      }
      const messages = body.messages.map((item) => {
        if (!item || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string') {
          throw new Error('Invalid message');
        }
        return { role: item.role, content: item.content.slice(0, 1200) };
      });
      if (messages[messages.length - 1].role !== 'user') {
        return Response.json({ error: 'Last message must be from user' }, { status: 400, headers: cors });
      }

      const apiResponse = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: env.OPENAI_MODEL || 'gpt-5-mini',
          instructions: SYSTEM_INSTRUCTIONS,
          input: messages,
          max_output_tokens: 700,
          store: false
        })
      });
      const result = await apiResponse.json();
      if (!apiResponse.ok) {
        return Response.json({ error: 'AI provider error' }, { status: 502, headers: cors });
      }
      const reply = (result.output || []).flatMap((item) => item.content || [])
        .filter((part) => part.type === 'output_text')
        .map((part) => part.text).join('\n').trim();
      if (!reply) return Response.json({ error: 'Empty AI response' }, { status: 502, headers: cors });
      return Response.json({ reply }, { headers: { ...cors, 'Cache-Control': 'no-store' } });
    } catch (error) {
      return Response.json({ error: 'Invalid request' }, { status: 400, headers: cors });
    }
  }
};
