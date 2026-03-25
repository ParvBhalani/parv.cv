# WhatsApp Notification Setup

When someone says "hello" on your portfolio, you'll get a WhatsApp notification on +91 6354823011.

## 1. CallMeBot Activation (one-time)

1. Add **+34 644 20 47 56** to your phone contacts
2. Send this message via WhatsApp: `I allow callmebot to send me messages`
3. Within 2 minutes, you'll receive your **API key** from the bot
4. Save this API key for Step 3

## 2. Database (Supabase)

Your table `portfolio_greetings` is created automatically on first API call. No manual setup needed.

## 3. Vercel Environment Variables

In [Vercel Dashboard](https://vercel.com) → Your Project → Settings → Environment Variables, add:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | `postgresql://postgres.mlpbfcklrmyhxcpinqgj:YOUR_ACTUAL_PASSWORD@aws-1-ap-southeast-2.pooler.supabase.com:5432/postgres` |
| `CALLMEBOT_API_KEY` | Your API key from Step 1 |
| `WHATSAPP_PHONE` | `916354823011` (optional, this is the default) |

**Important:** Replace `YOUR_ACTUAL_PASSWORD` with your Supabase database password.

## 4. Redeploy

After adding env vars, go to Deployments → ... → Redeploy to apply changes.

## 5. Test API

Open in browser: `https://shubh-cv-t9xs.vercel.app/api/hello`

If you see `{"ok":true,"msg":"Say Hello API"}` — API is working.
