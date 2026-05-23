const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Input limits to bound cost per request
const MAX_MESSAGE_CHARS = 1000;
const MAX_HISTORY_ITEMS = 10;
const MAX_HISTORY_ITEM_CHARS = 2000;

// Simple in-memory IP rate limit (per isolate). Good enough to stop trivial cost-abuse loops.
// 20 requests / 60s per IP.
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 20;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  arr.push(now);
  ipHits.set(ip, arr);
  return arr.length > RATE_MAX;
}

function clientIp(req: Request): string {
  const xff = req.headers.get('x-forwarded-for') ?? '';
  return xff.split(',')[0].trim() || req.headers.get('cf-connecting-ip') || 'unknown';
}

function generic(status: number, message: string) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  const ip = clientIp(req);
  if (isRateLimited(ip)) {
    return generic(429, 'Too many requests. Please wait a moment and try again.');
  }

  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body.message !== 'string') {
      return generic(400, 'A message is required.');
    }

    const message: string = body.message.trim();
    if (!message) return generic(400, 'A message is required.');
    if (message.length > MAX_MESSAGE_CHARS) {
      return generic(400, `Message is too long. Please keep it under ${MAX_MESSAGE_CHARS} characters.`);
    }

    const rawHistory = Array.isArray(body.conversationHistory) ? body.conversationHistory : [];
    const history = rawHistory
      .slice(-MAX_HISTORY_ITEMS)
      .filter(
        (m: any) =>
          m &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string'
      )
      .map((m: any) => ({
        role: m.role as 'user' | 'assistant',
        content: String(m.content).slice(0, MAX_HISTORY_ITEM_CHARS),
      }));

    const anthropicApiKey = Deno.env.get('ANTHROPIC_API_KEY');
    if (!anthropicApiKey) {
      console.error('ai-chat: ANTHROPIC_API_KEY not configured');
      return generic(500, 'The chat service is temporarily unavailable. Please try again later.');
    }

    const messages = [...history, { role: 'user', content: message }];

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': anthropicApiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-haiku-20241022',
        max_tokens: 600,
        system: `You are Dr. Kaufman's AI assistant. You help answer questions about integrative medicine, alternative therapies, holistic healthcare, medical cannabis, and weight management.

Key areas of expertise:
- Integrative and functional medicine approaches
- Medical cannabis recommendations and certification
- Holistic weight management strategies
- Alternative therapies and treatments
- Preventive healthcare

Always be helpful, professional, and informative. If asked about specific medical advice, remind users to consult with Dr. Kaufman directly for personalized medical recommendations.`,
        messages,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      console.error('ai-chat: Anthropic API error', response.status, detail);
      return generic(502, 'The chat service is temporarily unavailable. Please try again later.');
    }

    const data = await response.json();
    const aiResponse = data?.content?.[0]?.text ?? '';

    return new Response(JSON.stringify({ response: aiResponse }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('ai-chat: unexpected error', error);
    return generic(500, 'An unexpected error occurred. Please try again later.');
  }
});
