const nodemailer = require('nodemailer');
require('dotenv').config();

// Create transporter using Gmail SMTP (or any SMTP service)
// For production, set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in .env
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER || process.env.COMPANY_EMAIL || 'support@globalexpresslogistics.com',
    pass: process.env.SMTP_PASS || '',
  },
});

const COMPANY_NAME = 'Global Express Logistics';
const COMPANY_EMAIL = process.env.COMPANY_EMAIL || 'support@globalexpresslogistics.com';
const COMPANY_PHONE = '+1 (412) 227-3484';
const COMPANY_ADDRESS = 'Wyoming';
const FRONTEND_URL = (process.env.FRONTEND_URL || 'https://globalexpresslogistics.com')
  .replace(/\/$/, '')          // strip trailing slash
  .replace(/^(https?:\/\/)www\./, '$1'); // strip www. to avoid redirect that drops the hash

// Build a deep-link to the tracking page (HashRouter: /#/track/ID)
function trackingUrl(trackingId) {
  return `${FRONTEND_URL}/#/track/${trackingId}`;
}

/**
 * Send an email using the configured SMTP transport
 */
async function sendMail({ to, subject, html, text, attachments }) {
  // Local testing: log instead of delivering, so no real customer is emailed.
  if (process.env.MAIL_DRY_RUN === 'true') {
    console.log(`📧 [dry-run] Email to ${to}: ${subject}`);
    return { success: true, messageId: `dry-run-${Date.now()}` };
  }
  try {
    const info = await transporter.sendMail({
      from: `"${COMPANY_NAME}" <${COMPANY_EMAIL}>`,
      to,
      subject,
      html,
      text: text || subject,
      attachments,
    });
    console.log(`📧 Email sent to ${to}: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (err) {
    console.error(`❌ Email send failed to ${to}:`, err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Generate a professional HTML email template
 */
function emailTemplate({ title, preheader, bodyHtml }) {
  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body { margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f6f9; }
    .container { max-width: 600px; margin: 0 auto; }
    .header { background: linear-gradient(135deg, #0a192f, #112d57); padding: 32px 40px; text-align: center; }
    .header h1 { color: #ffffff; font-size: 22px; margin: 0 0 4px 0; letter-spacing: -0.5px; }
    .header p { color: #8892b0; font-size: 13px; margin: 0; }
    .body-content { background: #ffffff; padding: 32px 40px; }
    .footer { background: #0a192f; padding: 24px 40px; text-align: center; }
    .footer p { color: #8892b0; font-size: 11px; margin: 4px 0; }
    .footer a { color: #64ffda; text-decoration: none; }
    .btn { display: inline-block; padding: 12px 28px; background: #0a192f; color: #ffffff; text-decoration: none; border-radius: 4px; font-weight: 600; font-size: 14px; margin-top: 16px; }
    .btn:hover { background: #112d57; }
    .info-box { background: #f8f9fb; border-left: 4px solid #3b82f6; padding: 16px 20px; margin: 16px 0; border-radius: 0 4px 4px 0; }
    .divider { border: 0; height: 1px; background: #e5e7eb; margin: 24px 0; }
    .preheader { display: none; max-height: 0; overflow: hidden; }
  </style>
</head>
<body>
  <span class="preheader">${preheader || ''}</span>
  <div class="container">
    <div class="header">
      <h1>✈️ ${COMPANY_NAME}</h1>
      <p>Solutions Logistiques Mondiales</p>
    </div>
    <div class="body-content">
      ${bodyHtml}
    </div>
    <div class="footer">
      <p>${COMPANY_NAME}</p>
      <p>${COMPANY_ADDRESS} · ${COMPANY_PHONE}</p>
      <p><a href="mailto:${COMPANY_EMAIL}">${COMPANY_EMAIL}</a></p>
      <p style="margin-top: 12px; color: #4a5568; font-size: 10px;">Ceci est un message automatique. Merci de ne pas répondre directement à cet e-mail.</p>
    </div>
  </div>
</body>
</html>`;
}

/**
 * Build a professional support notification email for admins
 */
function buildSupportNotificationEmail({ visitorName, visitorEmail, messageContent, conversationId }) {
  const dashboardLink = `${FRONTEND_URL}/#/admin`;
  const previewText = messageContent.length > 100 ? messageContent.substring(0, 100) + '...' : messageContent;

  const html = emailTemplate({
    title: 'Nouvelle demande de support client',
    preheader: `Nouveau message de ${visitorName} : "${previewText}"`,
    bodyHtml: `
      <h2 style="color: #0a192f; font-size: 20px; margin: 0 0 8px 0;">🔔 Nouvelle demande d’assistance</h2>
      <p style="color: #4a5568; font-size: 14px; line-height: 1.6; margin: 0 0 20px 0;">
        Un client vous a contacté via le chat d’assistance en direct. Veuillez consulter son message et lui répondre rapidement.
      </p>

      <div class="info-box">
        <p style="margin: 0 0 8px 0; font-size: 12px; color: #6b7280; text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px;">Coordonnées du client</p>
        <p style="margin: 4px 0; color: #1f2937; font-size: 14px;"><strong>Nom :</strong> ${visitorName}</p>
        ${visitorEmail ? `<p style="margin: 4px 0; color: #1f2937; font-size: 14px;"><strong>E-mail :</strong> ${visitorEmail}</p>` : ''}
      </div>

      <div class="info-box" style="border-left-color: #10b981;">
        <p style="margin: 0 0 8px 0; font-size: 12px; color: #6b7280; text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px;">Aperçu du message</p>
        <p style="margin: 0; color: #1f2937; font-size: 14px; font-style: italic; line-height: 1.6;">« ${previewText} »</p>
      </div>

      <hr class="divider">

      <p style="color: #4a5568; font-size: 14px; line-height: 1.6;">
        Pour voir la conversation complète et répondre, veuillez accéder au tableau de bord administrateur :
      </p>

      <div style="text-align: center;">
        <a href="${dashboardLink}" class="btn" style="color: #ffffff;">Ouvrir le tableau de bord →</a>
      </div>

      <p style="color: #9ca3af; font-size: 12px; margin-top: 24px; text-align: center;">
        Cette notification a été envoyée automatiquement lorsqu’un client a démarré une conversation avec le support.
      </p>
    `,
  });

  return {
    subject: `🔔 Nouvelle demande de support de ${visitorName} — ${COMPANY_NAME}`,
    html,
    text: `Nouveau message de ${visitorName} (${visitorEmail || 'Aucun e-mail'}) : "${previewText}". Consulter dans le tableau de bord : ${dashboardLink}`,
  };
}

/**
 * Build a shipment status update email for tracking subscribers
 */
function buildTrackingUpdateEmail({ trackingId, status, statusLabel, location, notes, recipientName, pauseCategory, pauseReason, footerNote }) {
  const trackingLink = trackingUrl(trackingId);

  const statusColors = {
    'pending': '#6b7280',
    'picked-up': '#8b5cf6',
    'in-transit': '#3b82f6',
    'out-for-delivery': '#06b6d4',
    'delivered': '#10b981',
    'returned': '#ef4444',
    'paused': '#f59e0b',
  };
  const statusColor = statusColors[status] || '#3b82f6';

  let statusDetails = '';
  if (status === 'paused' && pauseCategory) {
    statusDetails = `
      <div class="info-box" style="border-left-color: #f59e0b;">
        <p style="margin: 0 0 4px 0; font-size: 12px; color: #6b7280; text-transform: uppercase; font-weight: 600;">Motif de la mise en pause</p>
        <p style="margin: 0; color: #1f2937; font-size: 14px;"><strong>${pauseCategory}</strong></p>
        ${pauseReason ? `<p style="margin: 4px 0 0 0; color: #4a5568; font-size: 13px;">${pauseReason}</p>` : ''}
      </div>
    `;
  }

  const html = emailTemplate({
    title: `Mise à jour de l’expédition — ${trackingId}`,
    preheader: `Statut de votre expédition ${trackingId} : ${statusLabel}`,
    bodyHtml: `
      <h2 style="color: #0a192f; font-size: 20px; margin: 0 0 8px 0;">📦 Mise à jour de votre expédition</h2>
      <p style="color: #4a5568; font-size: 14px; line-height: 1.6; margin: 0 0 20px 0;">
        Bonjour${recipientName ? ` ${recipientName}` : ''},<br>
        Voici les dernières informations concernant votre expédition :
      </p>

      <div style="background: #f8f9fb; border-radius: 8px; padding: 20px; margin: 16px 0; text-align: center;">
        <p style="margin: 0 0 4px 0; font-size: 11px; color: #6b7280; text-transform: uppercase; letter-spacing: 1px;">Numéro de suivi</p>
        <p style="margin: 0 0 16px 0; font-size: 20px; font-weight: 700; color: #0a192f; font-family: monospace;">${trackingId}</p>
        <div style="display: inline-block; padding: 8px 20px; border-radius: 20px; background: ${statusColor}1a; border: 1px solid ${statusColor}40;">
          <span style="color: ${statusColor}; font-size: 14px; font-weight: 600;">● ${statusLabel}</span>
        </div>
      </div>

      ${location ? `
      <div class="info-box">
        <p style="margin: 0 0 4px 0; font-size: 12px; color: #6b7280; text-transform: uppercase; font-weight: 600;">Localisation actuelle</p>
        <p style="margin: 0; color: #1f2937; font-size: 14px;">📍 ${location}</p>
      </div>
      ` : ''}

      ${notes ? `
      <div class="info-box" style="border-left-color: #8b5cf6;">
        <p style="margin: 0 0 4px 0; font-size: 12px; color: #6b7280; text-transform: uppercase; font-weight: 600;">Remarques</p>
        <p style="margin: 0; color: #1f2937; font-size: 14px;">${notes}</p>
      </div>
      ` : ''}

      ${statusDetails}

      <hr class="divider">

      <p style="color: #4a5568; font-size: 14px; line-height: 1.6;">
        Suivez votre expédition en temps réel grâce à notre système de suivi en direct :
      </p>

      <div style="text-align: center;">
        <a href="${trackingLink}" class="btn" style="color: #ffffff;">Suivre mon expédition →</a>
      </div>

      <p style="color: #9ca3af; font-size: 12px; margin-top: 24px; text-align: center;">
        ${footerNote || `Vous recevez cet e-mail car vous êtes inscrit aux notifications de suivi pour l’expédition ${trackingId}.`}
      </p>
    `,
  });

  return {
    subject: `📦 Expédition ${trackingId} — ${statusLabel}`,
    html,
    text: `Mise à jour de l’expédition ${trackingId} : ${statusLabel}. ${location ? 'Lieu : ' + location + '. ' : ''}${notes || ''} Suivre sur : ${trackingLink}`,
  };
}

/**
 * Build a shipment creation confirmation email.
 * role = 'sender' | 'receiver'
 */
function buildShipmentCreationEmail({ shipment, role }) {
  const isSender = role === 'sender';
  const trackingLink = trackingUrl(shipment.tracking_id);

  const cargoLabels = {
    'General': 'Général',
    'Electronics': 'Électronique',
    'Pharmaceuticals': 'Produits pharmaceutiques',
    'Perishables': 'Denrées périssables',
    'Auto Parts': 'Pièces automobiles',
    'Documents': 'Documents',
    'Fragile': 'Fragile',
    'Hazardous': 'Matières dangereuses',
    'Live Animals': 'Animaux vivants',
  };

  let formattedDate = 'À confirmer';
  if (shipment.estimated_delivery) {
    const d = new Date(String(shipment.estimated_delivery).includes('T')
      ? shipment.estimated_delivery
      : shipment.estimated_delivery + 'T12:00:00Z');
    formattedDate = d.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  let transportChain = 'Livraison standard';
  if (shipment.transport_modes) {
    let modes = shipment.transport_modes;
    if (typeof modes === 'string') { try { modes = JSON.parse(modes); } catch (e) {} }
    if (Array.isArray(modes) && modes.length > 0) transportChain = modes.join(' → ');
  }

  const title = isSender ? 'Expédition confirmée' : 'Votre colis est en route';
  const headline = isSender ? '📦 Expédition enregistrée avec succès !' : '🎁 Un colis est en chemin vers vous !';
  const intro = isSender
    ? `Votre expédition a bien été enregistrée auprès de <strong>${COMPANY_NAME}</strong> et est en cours de préparation pour le transit. Voici le récapitulatif complet.`
    : `Bonne nouvelle ! Une expédition a été confiée par <strong>${shipment.sender_name}</strong> et est en route vers vous. Voici tous les détails.`;

  const html = emailTemplate({
    title,
    preheader: `N° de suivi : ${shipment.tracking_id} | ${shipment.origin} → ${shipment.destination}`,
    bodyHtml: `
      <h2 style="color:#0a192f;font-size:20px;margin:0 0 8px 0;">${headline}</h2>
      <p style="color:#4a5568;font-size:14px;line-height:1.6;margin:0 0 20px 0;">${intro}</p>

      <div style="background:#0a192f;border-radius:8px;padding:20px;text-align:center;margin-bottom:20px;">
        <p style="color:#8892b0;font-size:11px;text-transform:uppercase;letter-spacing:1.5px;margin:0 0 6px 0;">Numéro de suivi</p>
        <p style="color:#64ffda;font-size:26px;font-weight:800;font-family:monospace;margin:0 0 12px 0;letter-spacing:2px;">${shipment.tracking_id}</p>
        <a href="${trackingLink}" style="display:inline-block;padding:10px 24px;background:#64ffda;color:#0a192f;text-decoration:none;border-radius:4px;font-weight:700;font-size:13px;">Suivre en direct →</a>
      </div>

      <div class="info-box">
        <p style="margin:0 0 10px 0;font-size:12px;color:#6b7280;text-transform:uppercase;font-weight:600;letter-spacing:0.5px;">📍 Itinéraire</p>
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="flex:1;">
            <p style="margin:0;font-size:11px;color:#9ca3af;">ORIGINE</p>
            <p style="margin:2px 0 0;font-size:14px;font-weight:600;color:#0a192f;">${shipment.origin}</p>
          </div>
          <div style="color:#3b82f6;font-size:18px;">→</div>
          <div style="flex:1;text-align:right;">
            <p style="margin:0;font-size:11px;color:#9ca3af;">DESTINATION</p>
            <p style="margin:2px 0 0;font-size:14px;font-weight:600;color:#0a192f;">${shipment.destination}</p>
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0;">
        <div class="info-box" style="margin:0;">
          <p style="margin:0 0 8px 0;font-size:12px;color:#6b7280;text-transform:uppercase;font-weight:600;">👤 Expéditeur</p>
          <p style="margin:2px 0;color:#1f2937;font-size:14px;font-weight:600;">${shipment.sender_name}</p>
          ${shipment.sender_email ? `<p style="margin:2px 0;color:#4a5568;font-size:12px;">${shipment.sender_email}</p>` : ''}
          ${shipment.sender_phone ? `<p style="margin:2px 0;color:#4a5568;font-size:12px;">${shipment.sender_phone}</p>` : ''}
        </div>
        <div class="info-box" style="margin:0;border-left-color:#10b981;">
          <p style="margin:0 0 8px 0;font-size:12px;color:#6b7280;text-transform:uppercase;font-weight:600;">👤 Destinataire</p>
          <p style="margin:2px 0;color:#1f2937;font-size:14px;font-weight:600;">${shipment.receiver_name}</p>
          ${shipment.receiver_email ? `<p style="margin:2px 0;color:#4a5568;font-size:12px;">${shipment.receiver_email}</p>` : ''}
          ${shipment.receiver_phone ? `<p style="margin:2px 0;color:#4a5568;font-size:12px;">${shipment.receiver_phone}</p>` : ''}
        </div>
      </div>

      <div class="info-box" style="border-left-color:#8b5cf6;">
        <p style="margin:0 0 10px 0;font-size:12px;color:#6b7280;text-transform:uppercase;font-weight:600;">📦 Détails du colis</p>
        <table style="width:100%;font-size:13px;border-collapse:collapse;">
          <tr><td style="padding:3px 0;color:#6b7280;width:40%;">Type de fret</td><td style="color:#1f2937;font-weight:500;">${cargoLabels[shipment.cargo_type] || shipment.cargo_type || 'Général'}</td></tr>
          ${shipment.weight ? `<tr><td style="padding:3px 0;color:#6b7280;">Poids</td><td style="color:#1f2937;font-weight:500;">${shipment.weight}</td></tr>` : ''}
          ${shipment.dimensions ? `<tr><td style="padding:3px 0;color:#6b7280;">Dimensions</td><td style="color:#1f2937;font-weight:500;">${shipment.dimensions}</td></tr>` : ''}
          ${shipment.description ? `<tr><td style="padding:3px 0;color:#6b7280;">Description</td><td style="color:#1f2937;font-weight:500;">${shipment.description}</td></tr>` : ''}
          ${shipment.declared_value ? `<tr><td style="padding:3px 0;color:#6b7280;">Valeur déclarée</td><td style="color:#1f2937;font-weight:500;">${shipment.declared_value} $</td></tr>` : ''}
          <tr><td style="padding:3px 0;color:#6b7280;">Assurance</td><td style="color:#1f2937;font-weight:500;">${shipment.insurance ? '✅ Assuré' : 'Sans assurance'}</td></tr>
        </table>
      </div>

      <div class="info-box" style="border-left-color:#06b6d4;">
        <p style="margin:0 0 8px 0;font-size:12px;color:#6b7280;text-transform:uppercase;font-weight:600;">🚚 Transport et livraison</p>
        <p style="margin:2px 0;color:#4a5568;font-size:13px;">Mode : <strong style="color:#1f2937;">${transportChain}</strong></p>
        <p style="margin:8px 0 0;color:#4a5568;font-size:13px;">Livraison estimée : <strong style="color:#0a192f;font-size:15px;">${formattedDate}</strong></p>
      </div>

      ${shipment.special_instructions ? `
      <div class="info-box" style="border-left-color:#f59e0b;">
        <p style="margin:0 0 6px 0;font-size:12px;color:#6b7280;text-transform:uppercase;font-weight:600;">⚠️ Instructions spéciales</p>
        <p style="margin:0;color:#1f2937;font-size:13px;">${shipment.special_instructions}</p>
      </div>` : ''}

      <hr class="divider">
      <div style="text-align:center;">
        <a href="${trackingLink}" class="btn" style="color:#ffffff;">Suivre votre expédition en direct →</a>
      </div>
      <p style="color:#9ca3af;font-size:12px;margin-top:20px;text-align:center;">
        Des questions ? Contactez-nous à <a href="mailto:${COMPANY_EMAIL}" style="color:#3b82f6;">${COMPANY_EMAIL}</a>
      </p>
    `,
  });

  return {
    subject: isSender
      ? `📦 Expédition confirmée — ${shipment.tracking_id} | ${COMPANY_NAME}`
      : `🎁 Votre colis est en route — ${shipment.tracking_id} | ${COMPANY_NAME}`,
    html,
    text: `N° de suivi : ${shipment.tracking_id}. ${shipment.origin} → ${shipment.destination}. Livraison est. : ${formattedDate}. Suivi : ${trackingLink}`,
  };
}

const { getPauseCategoryContent } = require('./pauseEmailHelper');

/**
 * Build a shipment pause / resume notification email for the receiver.
 */
function buildShipmentPauseEmail({ shipment, isPaused, pauseCategory, pauseReason, location, pausedAt }) {
  const trackingLink = trackingUrl(shipment.tracking_id);
  const timeString = pausedAt
    ? new Date(pausedAt).toLocaleString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZoneName: 'short' })
    : '';
  const cat = isPaused ? getPauseCategoryContent(pauseCategory, location) : null;

  const pauseBodyHtml = cat ? `
    <h2 style="color:#0a192f;font-size:20px;margin:0 0 6px 0;">⏸ Avis important : votre expédition est en pause</h2>
    <p style="color:#4a5568;font-size:14px;line-height:1.7;margin:0 0 24px 0;">
      Bonjour ${shipment.receiver_name || 'cher client'},<br><br>
      Nous vous écrivons pour vous communiquer une mise à jour importante concernant votre expédition avec <strong>${COMPANY_NAME}</strong>.
      Veuillez consulter attentivement les détails ci-dessous.
    </p>

    <div style="background:#0a192f;border-radius:10px;padding:22px;text-align:center;margin-bottom:24px;">
      <p style="color:#8892b0;font-size:11px;text-transform:uppercase;letter-spacing:2px;margin:0 0 6px 0;">Référence de suivi</p>
      <p style="color:#64ffda;font-size:26px;font-weight:800;font-family:monospace;margin:0 0 14px 0;letter-spacing:3px;">${shipment.tracking_id}</p>
      <div style="display:inline-block;background:${cat.color}22;border:1px solid ${cat.color}55;border-radius:20px;padding:8px 22px;">
        <span style="color:${cat.color};font-size:13px;font-weight:700;">${cat.emoji} ${cat.label}</span>
      </div>
    </div>

    <div style="background:#f8f9fb;border-radius:8px;padding:16px;margin-bottom:20px;">
      <p style="margin:0 0 10px;font-size:11px;color:#6b7280;text-transform:uppercase;font-weight:600;letter-spacing:0.5px;">📦 Itinéraire de l’expédition</p>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="width:45%;padding:4px 0;"><p style="margin:0;font-size:10px;color:#9ca3af;">DE</p><p style="margin:2px 0 0;font-size:14px;font-weight:700;color:#0a192f;">${shipment.origin}</p></td>
          <td style="text-align:center;color:#3b82f6;font-size:20px;font-weight:300;">→</td>
          <td style="width:45%;text-align:right;padding:4px 0;"><p style="margin:0;font-size:10px;color:#9ca3af;">VERS</p><p style="margin:2px 0 0;font-size:14px;font-weight:700;color:#0a192f;">${shipment.destination}</p></td>
        </tr>
      </table>
    </div>

    <div style="background:${cat.color}0d;border:1px solid ${cat.color}33;border-radius:10px;padding:20px;margin-bottom:20px;">
      <p style="margin:0 0 12px;font-size:14px;font-weight:700;color:${cat.color};">${cat.emoji} ${cat.headline}</p>
      <p style="margin:0;font-size:13px;color:#374151;line-height:1.8;">${cat.body}</p>
    </div>

    <div class="info-box" style="border-left-color:#f59e0b;">
      <p style="margin:0 0 12px;font-size:12px;color:#6b7280;text-transform:uppercase;font-weight:600;letter-spacing:0.5px;">📋 Détails de l’immobilisation</p>
      <table style="width:100%;font-size:13px;border-collapse:collapse;">
        ${location ? `<tr><td style="padding:5px 0;color:#6b7280;width:38%;vertical-align:top;">Localisation actuelle</td><td style="color:#1f2937;font-weight:600;padding:5px 0;">📍 ${location}</td></tr>` : ''}
        ${timeString ? `<tr><td style="padding:5px 0;color:#6b7280;vertical-align:top;">Début de la pause</td><td style="color:#1f2937;font-weight:600;padding:5px 0;">${timeString}</td></tr>` : ''}
        <tr><td style="padding:5px 0;color:#6b7280;vertical-align:top;">Motif</td><td style="color:${cat.color};font-weight:700;padding:5px 0;">${pauseCategory || 'Blocage opérationnel'}</td></tr>
        <tr><td style="padding:5px 0;color:#6b7280;vertical-align:top;">Itinéraire</td><td style="color:#1f2937;font-weight:600;padding:5px 0;">${shipment.origin} → ${shipment.destination}</td></tr>
      </table>
      ${pauseReason ? `
      <div style="margin-top:14px;padding-top:14px;border-top:1px solid #fde68a;">
        <p style="margin:0 0 6px;font-size:11px;color:#6b7280;text-transform:uppercase;font-weight:600;">Précisions de notre équipe d’exploitation</p>
        <p style="margin:0;font-size:13px;color:#1f2937;line-height:1.7;font-style:italic;border-left:3px solid #f59e0b;padding-left:12px;">« ${pauseReason} »</p>
      </div>` : ''}
    </div>

    <div class="info-box" style="border-left-color:#10b981;margin-top:16px;">
      <p style="margin:0 0 8px;font-size:12px;color:#6b7280;text-transform:uppercase;font-weight:600;">✅ Prochaines étapes</p>
      <p style="margin:0;font-size:13px;color:#1f2937;line-height:1.7;">${cat.action}</p>
      ${cat.urgency ? `<div style="margin-top:12px;padding:10px 14px;background:#fef2f2;border-radius:6px;border:1px solid #fecaca;"><p style="margin:0;font-size:12px;color:#dc2626;font-weight:600;">⚠️ ${cat.urgency}</p></div>` : ''}
    </div>
  ` : `
    <h2 style="color:#0a192f;font-size:20px;margin:0 0 8px 0;">▶️ Bonne nouvelle — Votre expédition est de nouveau en route !</h2>
    <p style="color:#4a5568;font-size:14px;line-height:1.7;margin:0 0 20px 0;">
      Bonjour ${shipment.receiver_name || 'cher client'},<br><br>
      Nous avons le plaisir de vous informer que votre expédition avec <strong>${COMPANY_NAME}</strong> a été libérée et a repris son acheminement vers sa destination finale.
    </p>
    <div style="background:#0a192f;border-radius:10px;padding:22px;text-align:center;margin-bottom:24px;">
      <p style="color:#8892b0;font-size:11px;text-transform:uppercase;letter-spacing:2px;margin:0 0 6px 0;">Référence de suivi</p>
      <p style="color:#64ffda;font-size:26px;font-weight:800;font-family:monospace;margin:0 0 14px 0;letter-spacing:3px;">${shipment.tracking_id}</p>
      <div style="display:inline-block;background:#10b98122;border:1px solid #10b98155;border-radius:20px;padding:8px 22px;">
        <span style="color:#10b981;font-size:13px;font-weight:700;">▶️ Expédition reprise — En transit</span>
      </div>
    </div>
    <div style="background:#f8f9fb;border-radius:8px;padding:16px;margin-bottom:20px;">
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="width:45%;padding:4px 0;"><p style="margin:0;font-size:10px;color:#9ca3af;">DE</p><p style="margin:2px 0 0;font-size:14px;font-weight:700;color:#0a192f;">${shipment.origin}</p></td>
          <td style="text-align:center;color:#3b82f6;font-size:20px;">→</td>
          <td style="width:45%;text-align:right;padding:4px 0;"><p style="margin:0;font-size:10px;color:#9ca3af;">VERS</p><p style="margin:2px 0 0;font-size:14px;font-weight:700;color:#0a192f;">${shipment.destination}</p></td>
        </tr>
      </table>
    </div>
    <div class="info-box" style="border-left-color:#10b981;">
      <p style="margin:0 0 8px;font-size:13px;font-weight:600;color:#065f46;">✅ Tous les motifs de blocage ont été levés</p>
      <p style="margin:0;font-size:13px;color:#1f2937;line-height:1.7;">Votre expédition est désormais de retour en transit actif vers <strong>${shipment.destination}</strong>. Notre équipe traite votre cargaison avec la plus haute priorité afin de minimiser tout impact sur votre délai de livraison.</p>
      ${pauseReason ? `<p style="margin:10px 0 0;font-size:13px;color:#4a5568;line-height:1.7;font-style:italic;border-left:3px solid #10b981;padding-left:12px;">« ${pauseReason} »</p>` : ''}
    </div>
  `;

  const html = emailTemplate({
    title: isPaused ? `Expédition en pause — ${shipment.tracking_id}` : `Expédition reprise — ${shipment.tracking_id}`,
    preheader: isPaused
      ? `Mise à jour importante : votre expédition ${shipment.tracking_id} a été mise en pause. Veuillez lire les détails.`
      : `Bonne nouvelle — votre expédition ${shipment.tracking_id} poursuit sa route vers sa destination !`,
    bodyHtml: `
      ${pauseBodyHtml}
      <hr style="border:0;height:1px;background:#e5e7eb;margin:28px 0;">
      <p style="color:#4a5568;font-size:13px;line-height:1.6;text-align:center;margin-bottom:16px;">Suivez l’état en temps réel de votre expédition 24h/24 et 7j/7 grâce à notre système de suivi en direct :</p>
      <div style="text-align:center;margin-bottom:24px;">
        <a href="${trackingLink}" style="display:inline-block;padding:14px 36px;background:#0a192f;color:#ffffff;text-decoration:none;border-radius:6px;font-weight:700;font-size:14px;letter-spacing:0.5px;">Suivre mon expédition en direct →</a>
      </div>
      <div style="text-align:center;padding:16px;background:#f8f9fb;border-radius:8px;">
        <p style="margin:0 0 4px;font-size:12px;color:#6b7280;">Besoin d’une assistance immédiate ?</p>
        <p style="margin:0;font-size:13px;color:#374151;">
          📧 <a href="mailto:${COMPANY_EMAIL}" style="color:#3b82f6;font-weight:600;">${COMPANY_EMAIL}</a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          📞 <strong>${COMPANY_PHONE}</strong>
        </p>
      </div>
    `,
  });

  return {
    subject: isPaused
      ? `⏸ Important : Expédition en pause — ${shipment.tracking_id} | ${COMPANY_NAME}`
      : `▶️ Expédition reprise et en transit — ${shipment.tracking_id} | ${COMPANY_NAME}`,
    html,
    text: isPaused
      ? `IMPORTANT : Votre expédition ${shipment.tracking_id} (${shipment.origin} → ${shipment.destination}) est en pause. Motif : ${pauseCategory || 'Blocage opérationnel'}. ${location ? 'Lieu : ' + location + '.' : ''} ${pauseReason ? 'Détails : ' + pauseReason : ''} Suivi : ${trackingLink} | Contact : ${COMPANY_EMAIL}`
      : `Votre expédition ${shipment.tracking_id} a repris son acheminement vers ${shipment.destination}. Suivi : ${trackingLink}`,
  };
}

/**
 * Build a shipment status change notification email for sender/receiver.
 */
function buildShipmentStatusChangeEmail({ shipment, newStatus, role, notes }) {
  const trackingLink = trackingUrl(shipment.tracking_id);
  const isSender = role === 'sender';

  const statusLabels = {
    'pending': 'Commande confirmée',
    'picked-up': 'Enlevée par le coursier',
    'in-transit': 'En transit',
    'out-for-delivery': 'En cours de livraison',
    'delivered': 'Livrée avec succès',
    'returned': 'Retournée à l’expéditeur',
  };
  const statusEmojis = {
    'pending': '📋', 'picked-up': '📦', 'in-transit': '🚚',
    'out-for-delivery': '📍', 'delivered': '✅', 'returned': '↩️',
  };
  const statusColors = {
    'pending': '#6b7280', 'picked-up': '#8b5cf6', 'in-transit': '#3b82f6',
    'out-for-delivery': '#06b6d4', 'delivered': '#10b981', 'returned': '#ef4444',
  };

  const label = statusLabels[newStatus] || newStatus;
  const emoji = statusEmojis[newStatus] || '📦';
  const color = statusColors[newStatus] || '#3b82f6';
  const recipientName = isSender ? shipment.sender_name : shipment.receiver_name;

  const deliveredSection = newStatus === 'delivered' ? `
    <div class="info-box" style="border-left-color:#10b981;">
      <p style="margin:0;color:#1f2937;font-size:14px;">✅ Votre expédition a bien été livrée à <strong>${shipment.destination}</strong>. Merci d’avoir choisi ${COMPANY_NAME} !</p>
    </div>` : '';

  const returnedSection = newStatus === 'returned' ? `
    <div class="info-box" style="border-left-color:#ef4444;">
      <p style="margin:0;color:#1f2937;font-size:14px;">↩️ Cette expédition a été retournée à l’expéditeur. Pour toute question, veuillez contacter notre équipe d’assistance.</p>
    </div>` : '';

  const notesSection = notes ? `
    <div class="info-box" style="border-left-color:#8b5cf6;">
      <p style="margin:0 0 4px 0;font-size:12px;color:#6b7280;text-transform:uppercase;font-weight:600;">Remarques</p>
      <p style="margin:0;color:#1f2937;font-size:14px;">${notes}</p>
    </div>` : '';

  const html = emailTemplate({
    title: `Mise à jour de l’expédition — ${shipment.tracking_id}`,
    preheader: `${emoji} Votre expédition ${shipment.tracking_id} est désormais : ${label}`,
    bodyHtml: `
      <h2 style="color:#0a192f;font-size:20px;margin:0 0 8px 0;">${emoji} Mise à jour du statut de l’expédition</h2>
      <p style="color:#4a5568;font-size:14px;line-height:1.6;margin:0 0 20px 0;">
        Bonjour ${recipientName},<br>
        Nous avons une mise à jour concernant votre expédition. Son statut actuel est désormais :
      </p>

      <div style="background:#f8f9fb;border-radius:8px;padding:20px;text-align:center;margin-bottom:20px;">
        <p style="margin:0 0 4px;font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:1px;">Numéro de suivi</p>
        <p style="margin:0 0 16px;font-size:22px;font-weight:800;font-family:monospace;color:#0a192f;">${shipment.tracking_id}</p>
        <div style="display:inline-block;padding:10px 24px;border-radius:24px;background:${color}1a;border:2px solid ${color}40;">
          <span style="color:${color};font-size:15px;font-weight:700;">${emoji} ${label}</span>
        </div>
      </div>

      <div class="info-box">
        <p style="margin:0 0 8px 0;font-size:12px;color:#6b7280;text-transform:uppercase;font-weight:600;">📍 Itinéraire</p>
        <p style="margin:0;color:#1f2937;font-size:14px;">
          <strong>${shipment.origin}</strong> → <strong>${shipment.destination}</strong>
        </p>
      </div>

      ${deliveredSection}
      ${returnedSection}
      ${notesSection}

      <hr class="divider">
      <div style="text-align:center;">
        <a href="${trackingLink}" class="btn" style="color:#ffffff;">Suivre mon expédition →</a>
      </div>
      <p style="color:#9ca3af;font-size:12px;margin-top:20px;text-align:center;">
        Des questions ? Contactez-nous à <a href="mailto:${COMPANY_EMAIL}" style="color:#3b82f6;">${COMPANY_EMAIL}</a>
      </p>
    `,
  });

  return {
    subject: `${emoji} Expédition ${label} — ${shipment.tracking_id} | ${COMPANY_NAME}`,
    html,
    text: `Mise à jour de l’expédition ${shipment.tracking_id} : ${label}. Itinéraire : ${shipment.origin} → ${shipment.destination}. Suivi : ${trackingLink}`,
  };
}

module.exports = {
  sendMail,
  emailTemplate,
  buildSupportNotificationEmail,
  buildTrackingUpdateEmail,
  buildShipmentCreationEmail,
  buildShipmentPauseEmail,
  buildShipmentStatusChangeEmail,
  FRONTEND_URL,
  COMPANY_NAME,
  COMPANY_EMAIL,
};
