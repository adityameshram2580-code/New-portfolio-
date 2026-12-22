import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Server-side contact inquiry validation & optional Resend email delivery
  app.post('/api/contact', async (req, res) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const company = typeof req.body?.company === 'string' ? req.body.company.trim() : '';
    const projectType =
      typeof req.body?.projectType === 'string' ? req.body.projectType.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!projectType) {
      res.status(400).json({ error: 'Please select a project type.' });
      return;
    }
    if (message.length < 10) {
      res.status(400).json({
        error: 'Please share a brief message (at least 10 characters).',
      });
      return;
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail =
      process.env.CONTACT_TO_EMAIL || 'riyameshram342002@gmail.com';
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || 'Portfolio Inquiry <onboarding@resend.dev>';

    if (resendApiKey) {
      try {
        const emailResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [recipientEmail],
            reply_to: email,
            subject: `[Portfolio Inquiry] ${projectType} — ${name}`,
            text: [
              `Name: ${name}`,
              `Email: ${email}`,
              company ? `Company / Brand: ${company}` : null,
              `Project Type: ${projectType}`,
              '',
              'Message:',
              message,
            ]
              .filter(Boolean)
              .join('\n'),
          }),
        });

        if (!emailResponse.ok) {
          res.status(502).json({
            error:
              'Email provider rejected delivery. Please use the pre-filled email draft button below.',
          });
          return;
        }

        res.json({ ok: true, delivered: true });
        return;
      } catch {
        res.status(502).json({
          error:
            'Could not reach the email delivery service. Please use the pre-filled email draft button below.',
        });
        return;
      }
    }

    // Honest response when no email delivery API key is configured
    res.json({
      ok: true,
      delivered: false,
      message:
        'Your inquiry passed validation, but direct server email sending is not configured yet (set RESEND_API_KEY in server environment variables). Click below to send your pre-filled email draft directly to Riya.',
    });
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
