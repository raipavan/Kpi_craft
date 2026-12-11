import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  websiteUrl?: string;
  service?: string;
  budget?: string;
  message?: string;
  source?: string;
  plan?: string;
  billing?: string;
  price?: string;
}

const DEFAULT_RECIPIENT = 'info@kpikraft.com';
const DEFAULT_STRAPI_URL = 'https://cms.kpikraft.com';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanField(value: unknown, maxLength = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function sendHostingerMail(params: {
  mailboxId: string;
  token: string;
  to: string | string[];
  displayName?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<{ ok: boolean; error?: string }> {
  const response = await fetch(
    `https://api.mail.hostinger.com/api/v1/mailboxes/${encodeURIComponent(params.mailboxId)}/send`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${params.token}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        to: Array.isArray(params.to) ? params.to : [params.to],
        displayName: params.displayName || 'KPI Kraft',
        subject: params.subject,
        text: params.text,
        html: params.html,
      }),
      cache: 'no-store',
    },
  );

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    return {
      ok: false,
      error: `Mail API returned ${response.status}${body ? `: ${body.slice(0, 200)}` : ''}`,
    };
  }

  return { ok: true };
}

async function saveLeadToStrapi(payload: ContactPayload): Promise<{ ok: boolean; error?: string }> {
  const strapiUrl = (process.env.NEXT_PUBLIC_STRAPI_URL || DEFAULT_STRAPI_URL).replace(/\/$/, '');
  const composedMessage = [
    payload.plan
      ? `Selected Plan: ${payload.plan}${payload.billing ? ` (${payload.billing})` : ''}${payload.price ? ` - $${payload.price}` : ''}`
      : '',
    payload.message || '',
  ]
    .filter(Boolean)
    .join('\n\n');

  const response = await fetch(`${strapiUrl}/api/contact-messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      data: {
        name: payload.name,
        email: payload.email,
        phone: payload.phone || undefined,
        company: payload.company || undefined,
        websiteUrl: payload.websiteUrl || undefined,
        service: payload.service || undefined,
        budget: payload.budget || undefined,
        message: composedMessage || undefined,
        source: payload.source || 'contact-page',
      },
    }),
    cache: 'no-store',
  });

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    return {
      ok: false,
      error: `Strapi returned ${response.status}${body ? `: ${body.slice(0, 200)}` : ''}`,
    };
  }

  return { ok: true };
}

function buildInternalNotificationEmail(payload: ContactPayload) {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safePhone = escapeHtml(payload.phone || 'Not provided');
  const safeCompany = escapeHtml(payload.company || 'Not provided');
  const safeWebsite = escapeHtml(payload.websiteUrl || 'Not provided');
  const safeService = escapeHtml(payload.service || 'Not specified');
  const safeBudget = escapeHtml(payload.budget || 'Not specified');
  const safePlan = payload.plan
    ? escapeHtml(
        `${payload.plan}${payload.billing ? ` (${payload.billing})` : ''}${payload.price ? ` - $${payload.price}/mo` : ''}`,
      )
    : '';
  const safeSource = escapeHtml(payload.source || 'contact-page');
  const safeMessage = escapeHtml(payload.message || 'No additional notes provided.').replace(/\n/g, '<br />');

  const subjectPrefix = payload.plan ? `New Quote Request (${payload.plan})` : 'New Quote / Audit Request';
  const subject = `${subjectPrefix} — ${payload.name}${payload.company ? ` (${payload.company})` : ''}`;

  const rows: Array<[string, string]> = [
    ['Name', safeName],
    ['Work Email', `<a href="mailto:${safeEmail}" style="color:#0b5fff;text-decoration:none;">${safeEmail}</a>`],
    ['Phone / WhatsApp', safePhone],
    ['Company', safeCompany],
    ['Website URL', safeWebsite],
    ['Primary Service', safeService],
    ['Budget / Tier', safeBudget],
    ...(safePlan ? ([['Selected Plan', safePlan]] as Array<[string, string]>) : []),
    ['Source', safeSource],
  ];

  const htmlRows = rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:13px;font-weight:600;color:#374151;width:160px;vertical-align:top;">${label}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-size:14px;color:#111827;vertical-align:top;">${value}</td>
      </tr>`,
    )
    .join('');

  const replySubject = encodeURIComponent(`Re: Your KPI Kraft inquiry (${payload.service || 'Growth & SEO'})`);
  const html = `
  <div style="font-family:Inter,Arial,sans-serif;background:#f8fafc;padding:24px;color:#111827;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
      <div style="background:#0f172a;color:#ffffff;padding:20px 24px;">
        <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#94a3b8;">KPI Kraft Lead Intake</div>
        <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;">${escapeHtml(subjectPrefix)}</h1>
      </div>
      <div style="padding:20px 24px;">
        <table style="width:100%;border-collapse:collapse;">
          ${htmlRows}
        </table>
        <div style="margin-top:20px;padding:16px;background:#f8fafc;border:1px solid #e5e7eb;border-radius:8px;">
          <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:#64748b;margin-bottom:8px;">Project Details</div>
          <div style="font-size:14px;line-height:1.6;color:#111827;">${safeMessage}</div>
        </div>
        <div style="margin-top:24px;">
          <a href="mailto:${safeEmail}?subject=${replySubject}" style="display:inline-block;background:#0f172a;color:#ffffff;padding:12px 18px;border-radius:8px;font-size:14px;font-weight:600;text-decoration:none;">Reply to ${safeName}</a>
        </div>
      </div>
    </div>
  </div>`;

  const text = [
    `${subjectPrefix}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone / WhatsApp: ${payload.phone || 'Not provided'}`,
    `Company: ${payload.company || 'Not provided'}`,
    `Website URL: ${payload.websiteUrl || 'Not provided'}`,
    `Service: ${payload.service || 'Not specified'}`,
    `Budget: ${payload.budget || 'Not specified'}`,
    ...(payload.plan
      ? [`Selected Plan: ${payload.plan}${payload.billing ? ` (${payload.billing})` : ''}${payload.price ? ` - $${payload.price}/mo` : ''}`]
      : []),
    `Source: ${payload.source || 'contact-page'}`,
    '',
    'Project Details:',
    payload.message || 'No additional notes provided.',
  ].join('\n');

  return { subject, html, text };
}

function buildCustomerConfirmationEmail(payload: ContactPayload, recipientEmail: string) {
  const safeName = escapeHtml(payload.name);
  const safeService = escapeHtml(payload.service || 'Digital Marketing & SEO');
  const safePlan = payload.plan ? escapeHtml(payload.plan) : '';
  const safeRecipient = escapeHtml(recipientEmail);

  const subject = 'We received your KPI Kraft quote request';
  const html = `
  <div style="font-family:Inter,Arial,sans-serif;background:#f8fafc;padding:24px;color:#111827;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
      <div style="background:#0f172a;color:#ffffff;padding:20px 24px;">
        <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#94a3b8;">KPI Kraft</div>
        <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;">Quote &amp; Audit Request Received</h1>
      </div>
      <div style="padding:24px;font-size:15px;line-height:1.6;color:#1f2937;">
        <p style="margin-top:0;">Hi ${safeName},</p>
        <p>Thank you for reaching out to KPI Kraft. Our team has received your inquiry regarding <strong>${safeService}</strong>${safePlan ? ` (Plan: <strong>${safePlan}</strong>)` : ''} and will reply within one business day.</p>
        <p>If you have additional context, analytics screenshots, or timelines to share, simply reply directly to this email (<a href="mailto:${safeRecipient}" style="color:#0b5fff;text-decoration:none;">${safeRecipient}</a>).</p>
        <p style="margin-bottom:0;">Best regards,<br /><strong>KPI Kraft Team</strong><br /><a href="https://kpikraft.com" style="color:#0b5fff;text-decoration:none;">kpikraft.com</a></p>
      </div>
    </div>
  </div>`;

  const text = [
    `Hi ${payload.name},`,
    '',
    `Thank you for reaching out to KPI Kraft. Our team has received your inquiry regarding ${payload.service || 'Digital Marketing & SEO'}${payload.plan ? ` (Plan: ${payload.plan})` : ''} and will reply within one business day.`,
    '',
    `If you have additional context to share, reply directly to ${recipientEmail}.`,
    '',
    'Best regards,',
    'KPI Kraft Team',
    'https://kpikraft.com',
  ].join('\n');

  return { subject, html, text };
}

export async function POST(request: Request) {
  let rawBody: Record<string, unknown>;
  try {
    rawBody = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const payload: ContactPayload = {
    name: cleanField(rawBody.name, 160),
    email: cleanField(rawBody.email, 200),
    phone: cleanField(rawBody.phone, 80),
    company: cleanField(rawBody.company, 160),
    websiteUrl: cleanField(rawBody.websiteUrl, 300),
    service: cleanField(rawBody.service, 160),
    budget: cleanField(rawBody.budget, 120),
    message: cleanField(rawBody.message, 4000),
    source: cleanField(rawBody.source, 80) || 'contact-page',
    plan: cleanField(rawBody.plan, 120),
    billing: cleanField(rawBody.billing, 40),
    price: cleanField(rawBody.price, 40),
  };

  if (!payload.name || !payload.email) {
    return NextResponse.json(
      { ok: false, error: 'Please provide both your name and email address.' },
      { status: 400 },
    );
  }

  if (!isValidEmail(payload.email)) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email address.' }, { status: 400 });
  }

  if (!payload.websiteUrl && !payload.message) {
    return NextResponse.json(
      { ok: false, error: 'Please include your website URL or a brief project summary.' },
      { status: 400 },
    );
  }

  const mailToken = process.env.HOSTINGER_MAIL_API_TOKEN?.trim() || '';
  const mailboxId = process.env.HOSTINGER_MAILBOX_ID?.trim() || '';
  const recipientEmail = process.env.QUOTE_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT;

  const internalEmail = buildInternalNotificationEmail(payload);

  const [mailResult, strapiResult] = await Promise.allSettled([
    mailToken && mailboxId
      ? sendHostingerMail({
          mailboxId,
          token: mailToken,
          to: recipientEmail,
          displayName: `KPI Kraft Quotes (${payload.name})`,
          subject: internalEmail.subject,
          text: internalEmail.text,
          html: internalEmail.html,
        })
      : Promise.resolve({ ok: false, error: 'Hostinger mail credentials are not configured.' }),
    saveLeadToStrapi(payload),
  ]);

  const emailed = mailResult.status === 'fulfilled' && mailResult.value.ok;
  const savedToStrapi = strapiResult.status === 'fulfilled' && strapiResult.value.ok;

  console.log('[contact/route] Inquiry processed', {
    source: payload.source,
    emailed,
    savedToStrapi,
  });

  if (!emailed) {
    const reason =
      mailResult.status === 'fulfilled' ? mailResult.value.error : String(mailResult.reason);
    console.error('[contact/route] Email delivery failed:', reason);
  }

  if (!savedToStrapi) {
    const reason =
      strapiResult.status === 'fulfilled' ? strapiResult.value.error : String(strapiResult.reason);
    console.error('[contact/route] Strapi lead capture failed:', reason);
  }

  const shouldSendAutoreply =
    emailed &&
    process.env.SEND_CUSTOMER_AUTOREPLY !== 'false' &&
    payload.email.toLowerCase() !== recipientEmail.toLowerCase();

  if (shouldSendAutoreply) {
    const confirmation = buildCustomerConfirmationEmail(payload, recipientEmail);
    try {
      const replyRes = await sendHostingerMail({
        mailboxId,
        token: mailToken,
        to: [payload.email],
        displayName: 'KPI Kraft',
        subject: confirmation.subject,
        text: confirmation.text,
        html: confirmation.html,
      });
      if (!replyRes.ok) {
        console.warn('[contact/route] Customer confirmation email failed:', replyRes.error);
      }
    } catch (err) {
      console.warn('[contact/route] Customer confirmation email error:', err);
    }
  }

  if (!emailed) {
    return NextResponse.json(
      {
        ok: false,
        emailed: false,
        savedToStrapi,
        error: `Unable to email your quote right now. Please email ${recipientEmail} directly.`,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    emailed,
    savedToStrapi,
    recipient: recipientEmail,
  });
}
