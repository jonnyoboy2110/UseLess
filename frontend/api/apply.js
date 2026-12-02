// Vercel serverless function: forwards a job application to a Discord channel.
// The webhook URL lives in the DISCORD_WEBHOOK_URL environment variable (Vercel
// project settings), so it never appears in the site's public code.

const clean = (value, max) =>
  String(value ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }

  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) {
    return res.status(500).json({ ok: false, error: 'not configured' });
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body || {};
  const first = clean(body.firstName, 60);
  const last = clean(body.lastName, 60);
  const role = clean(body.role, 120);

  if (!first || !last || !role) {
    return res.status(400).json({ ok: false, error: 'missing fields' });
  }

  const content =
    `**New UseLess job application**\n` +
    `**Name:** ${first} ${last}\n` +
    `**Role:** ${role}`;

  try {
    const r = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // parse: [] stops submitted text from pinging @everyone or anyone else
      body: JSON.stringify({ content, allowed_mentions: { parse: [] } }),
    });
    if (!r.ok) return res.status(502).json({ ok: false });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ ok: false });
  }
}

function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}
