// Vercel Serverless - Say Hello API

const { Pool } = require('pg');

async function sendWhatsApp(message) {
  const apiKey = process.env.CALLMEBOT_API_KEY;
  const phone = process.env.WHATSAPP_PHONE || '916354823011';
  if (!apiKey) return false;
  const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${encodeURIComponent(message)}&apikey=${apiKey}`;
  try {
    const res = await fetch(url);
    return res.ok;
  } catch (_) {
    return false;
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, msg: 'Say Hello API' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try { body = JSON.parse(body); } catch (_) { body = {}; }
    }
    const { name = '', message = '' } = body || {};
    const safeName = (name || 'Anonymous').toString().slice(0, 255);
    const safeMsg = (message || 'hello').toString();

    let dbSaved = false;
    const dbUrl = process.env.DATABASE_URL;

    if (dbUrl) {
      const pool = new Pool({
        connectionString: dbUrl,
        ssl: { rejectUnauthorized: false },
        max: 1,
        idleTimeoutMillis: 10000,
        connectionTimeoutMillis: 8000
      });
      try {
        await pool.query(`
          CREATE TABLE IF NOT EXISTS portfolio_greetings (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255),
            message TEXT,
            created_at TIMESTAMP DEFAULT NOW()
          )
        `);
        await pool.query(
          'INSERT INTO portfolio_greetings (name, message) VALUES ($1, $2)',
          [safeName, safeMsg]
        );
        dbSaved = true;
      } catch (e) {
        console.error('DB error:', e.message);
      } finally {
        await pool.end();
      }
    }

    const whatsappMsg = `👋 Portfolio Alert\n\nSomeone said hello!\nName: ${safeName}\nMessage: ${safeMsg}`;
    const whatsappSent = await sendWhatsApp(whatsappMsg);

    return res.status(200).json({
      success: true,
      message: 'Thanks for saying hello!',
      dbSaved,
      whatsappSent
    });
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({
      success: false,
      error: String(error.message || 'Server error')
    });
  }
};
