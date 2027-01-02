import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const TARGET_EMAIL = 'mohitmundke20@gmail.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Loads key=value pairs from local .env / .env.local if present in ROOT_DIR.
 * Never overrides variables already supplied by the runtime environment.
 */
export function loadLocalEnv() {
  for (const filename of ['.env.local', '.env']) {
    const filePath = path.join(ROOT_DIR, filename);
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!process.env[key] && val !== '') {
        process.env[key] = val;
      }
    }
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderControls(str) {
  return String(str || '').replace(/[\r\n]+/g, ' ').trim();
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    return req.body ? JSON.parse(req.body) : {};
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    if (Buffer.concat(chunks).length > 64 * 1024) {
      throw new Error('Request payload too large');
    }
  }
  const text = Buffer.concat(chunks).toString('utf8').trim();
  return text ? JSON.parse(text) : {};
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

export async function deliverContactEmail({ name, email, subject, message }) {
  loadLocalEnv();

  const cleanName = stripHeaderControls(name).slice(0, 120);
  const cleanEmail = stripHeaderControls(email).slice(0, 160);
  const cleanSubject = stripHeaderControls(subject || 'Portfolio Inquiry').slice(0, 180);
  const cleanMessage = String(message || '').trim().slice(0, 5000);

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return { status: 400, body: { ok: false, message: 'Name, email, and message are required.' } };
  }
  if (!EMAIL_RE.test(cleanEmail)) {
    return { status: 400, body: { ok: false, message: 'Please enter a valid email address.' } };
  }

  const recipient = stripHeaderControls(process.env.CONTACT_TO_EMAIL || TARGET_EMAIL);
  const gmailUser = stripHeaderControls(process.env.GMAIL_USER || recipient);
  const gmailPass = String(process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  const web3Key = String(process.env.WEB3FORMS_ACCESS_KEY || '').trim();
  const isVercel = Boolean(process.env.VERCEL);
  const setupWhere = isVercel ? 'Vercel Settings -> Environment Variables' : '.env';

  // 1. Direct Gmail SMTP via Nodemailer (works locally and in Vercel production)
  if (gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPass
        }
      });

      const htmlBody = [
        '<div style="font-family:Arial,sans-serif;max-width:600px;background:#0A0C0E;color:#EDE7DC;padding:24px;border:1px solid #2A313B;border-radius:10px;">',
        `<h2 style="margin:0 0 16px;color:#E8913C;font-size:18px;">New portfolio message from ${escapeHtml(cleanName)}</h2>`,
        `<p style="margin:4px 0;font-size:14px;"><strong>Name:</strong> ${escapeHtml(cleanName)}</p>`,
        `<p style="margin:4px 0;font-size:14px;"><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>`,
        `<p style="margin:4px 0 16px;font-size:14px;"><strong>Subject:</strong> ${escapeHtml(cleanSubject)}</p>`,
        '<div style="padding:14px;background:#101317;border:1px solid #2A313B;border-radius:8px;white-space:pre-wrap;font-size:14px;line-height:1.5;">',
        escapeHtml(cleanMessage),
        '</div>',
        '</div>'
      ].join('');

      await transporter.sendMail({
        from: `"${cleanName} (Portfolio Contact)" <${gmailUser}>`,
        to: recipient,
        replyTo: `"${cleanName}" <${cleanEmail}>`,
        subject: `[Portfolio] ${cleanSubject} — ${cleanName}`,
        text: `Name: ${cleanName}\nEmail: ${cleanEmail}\nSubject: ${cleanSubject}\n\nMessage:\n${cleanMessage}`,
        html: htmlBody
      });

      return {
        status: 200,
        body: { ok: true, provider: 'gmail-smtp', message: `Delivered to ${recipient}` }
      };
    } catch (err) {
      return {
        status: 502,
        body: {
          ok: false,
          provider: 'gmail-smtp',
          message: 'Gmail SMTP authentication failed. Verify GMAIL_USER and GMAIL_APP_PASSWORD in .env.',
          details: err.message
        }
      };
    }
  }

  // 2. Web3Forms Server-Side Delivery (when WEB3FORMS_ACCESS_KEY is configured)
  if (web3Key) {
    try {
      const wfRes = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          name: cleanName,
          email: cleanEmail,
          subject: `[Portfolio] ${cleanSubject}`,
          message: cleanMessage,
          from_name: 'Mohit Mundke Portfolio'
        })
      });
      const wfData = await wfRes.json().catch(() => ({}));
      if (wfRes.ok && wfData && wfData.success === true) {
        return {
          status: 200,
          body: { ok: true, provider: 'web3forms', message: `Delivered to ${recipient}` }
        };
      }
      return {
        status: 502,
        body: {
          ok: false,
          provider: 'web3forms',
          message: wfData?.message || 'Web3Forms delivery failed. Check WEB3FORMS_ACCESS_KEY in .env.'
        }
      };
    } catch (err) {
      return {
        status: 502,
        body: {
          ok: false,
          provider: 'web3forms',
          message: 'Network error reaching Web3Forms.',
          details: err.message
        }
      };
    }
  }

  // 3. Server-side FormSubmit Relay Fallback (verifies actual JSON success flag)
  try {
    const fsRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://mohitmundkeco.vercel.app',
        Referer: 'https://mohitmundkeco.vercel.app/'
      },
      body: JSON.stringify({
        name: cleanName,
        email: cleanEmail,
        _replyto: cleanEmail,
        _subject: `Portfolio contact: ${cleanSubject} — ${cleanName}`,
        _template: 'table',
        Subject: cleanSubject,
        Message: cleanMessage
      })
    });

    const fsData = await fsRes.json().catch(() => null);
    const fsSuccess = Boolean(fsData && (fsData.success === true || fsData.success === 'true'));
    if (fsRes.ok && fsSuccess) {
      return {
        status: 200,
        body: { ok: true, provider: 'formsubmit', message: `Delivered to ${recipient}` }
      };
    }

      return {
        status: 503,
        body: {
          ok: false,
          needsSetup: true,
          provider: 'formsubmit',
          details: fsData?.message || `HTTP ${fsRes.status}`,
          message: `Direct Gmail SMTP is not active yet. Add GMAIL_APP_PASSWORD in ${setupWhere} and redeploy.`
        }
      };
    } catch (err) {
      return {
        status: 503,
        body: {
          ok: false,
          needsSetup: true,
          message: `Direct Gmail SMTP is not active yet. Add GMAIL_APP_PASSWORD in ${setupWhere} and redeploy.`,
          details: err.message
        }
      };
    }
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('Allow', 'POST, OPTIONS');
    res.end();
    return;
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    sendJson(res, 405, { ok: false, message: 'Method not allowed' });
    return;
  }

  try {
    const payload = await readJsonBody(req);
    const result = await deliverContactEmail(payload || {});
    sendJson(res, result.status, result.body);
  } catch (err) {
    sendJson(res, 400, { ok: false, message: 'Invalid JSON request body', details: err.message });
  }
}
