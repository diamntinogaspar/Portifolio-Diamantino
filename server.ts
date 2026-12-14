import dotenv from 'dotenv';
import express from 'express';
import type {Request, Response} from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    const emailConfigured = Boolean(
      process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL,
    );
    const cvPdfPath = path.resolve(__dirname, 'public', 'cv-diamantino-gaspar.pdf');
    const cvAvailable = fs.existsSync(cvPdfPath);

    res.json({
      status: 'ok',
      emailConfigured,
      cvAvailable,
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as ContactPayload;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({
        ok: false,
        error: 'Indique o seu nome completo (entre 2 e 120 caracteres).',
      });
      return;
    }

    if (!isValidEmail(email) || email.length > 160) {
      res.status(400).json({
        ok: false,
        error: 'Indique um endereço de e-mail válido.',
      });
      return;
    }

    if (subject.length < 3 || subject.length > 160) {
      res.status(400).json({
        ok: false,
        error: 'Indique um assunto claro (entre 3 e 160 caracteres).',
      });
      return;
    }

    if (message.length < 10 || message.length > 4000) {
      res.status(400).json({
        ok: false,
        error: 'A mensagem deve ter entre 10 e 4000 caracteres.',
      });
      return;
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() || 'diamantinogjorge@gmail.com';

    if (!resendApiKey || !fromEmail) {
      res.status(503).json({
        ok: false,
        configured: false,
        error:
          'O serviço de envio direto ainda não está configurado no servidor (variáveis RESEND_API_KEY e CONTACT_FROM_EMAIL). Utilize os botões de envio direto por E-mail ou WhatsApp abaixo.',
      });
      return;
    }

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portefólio] ${subject}`,
          text: `Nome: ${name}\nE-mail: ${email}\nAssunto: ${subject}\n\nMensagem:\n${message}`,
          html: `
            <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 600px;">
              <h2 style="color: #0a192f; margin-bottom: 16px;">Nova mensagem via Portefólio</h2>
              <p><strong>Nome:</strong> ${escapeHtml(name)}</p>
              <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
              <p><strong>Assunto:</strong> ${escapeHtml(subject)}</p>
              <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
              <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
            </div>
          `,
        }),
      });

      if (!response.ok) {
        const detail = await response.text();
        console.error('Erro na API Resend:', response.status, detail);
        res.status(502).json({
          ok: false,
          configured: true,
          error:
            'Não foi possível concluir o envio através do serviço de e-mail neste momento. Por favor, utilize o contacto direto por E-mail ou WhatsApp.',
        });
        return;
      }

      res.json({
        ok: true,
        configured: true,
        message: 'Mensagem enviada com sucesso. Obrigado pelo contacto!',
      });
    } catch (error) {
      console.error('Falha de rede no envio de e-mail:', error);
      res.status(502).json({
        ok: false,
        configured: true,
        error:
          'Ocorreu uma falha de ligação ao enviar a mensagem. Tente novamente ou utilize o contacto direto.',
      });
    }
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
