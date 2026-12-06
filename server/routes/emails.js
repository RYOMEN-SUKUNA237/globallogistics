const express = require('express');
const { pool, supabase } = require('../db');
const { authMiddleware } = require('../middleware/auth');
const { sendMail, buildSupportNotificationEmail, buildTrackingUpdateEmail, emailTemplate, FRONTEND_URL, COMPANY_NAME } = require('../utils/mailer');

const router = express.Router();

// ─── ENSURE TABLES EXIST ─────────────────────────────────────────────
(async () => {
  try {
    // Table for email drafts (admin reviews before sending)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS email_drafts (
        id SERIAL PRIMARY KEY,
        type VARCHAR(50) NOT NULL DEFAULT 'tracking_update',
        recipient_email VARCHAR(200) NOT NULL,
        recipient_name VARCHAR(200),
        subject TEXT NOT NULL,
        html_body TEXT NOT NULL,
        text_body TEXT,
        status VARCHAR(20) DEFAULT 'draft',
        related_tracking_id VARCHAR(50),
        related_conversation_id INTEGER,
        metadata JSONB DEFAULT '{}',
        created_at TIMESTAMP DEFAULT NOW(),
        sent_at TIMESTAMP
      )
    `);

    // Table for tracking subscribers
    await pool.query(`
      CREATE TABLE IF NOT EXISTS tracking_subscribers (
        id SERIAL PRIMARY KEY,
        tracking_id VARCHAR(50) NOT NULL,
        email VARCHAR(200) NOT NULL,
        name VARCHAR(200),
        subscribed_at TIMESTAMP DEFAULT NOW(),
        is_active BOOLEAN DEFAULT TRUE,
        UNIQUE(tracking_id, email)
      )
    `);

    console.log('✅ Email drafts & tracking subscribers tables ready');
  } catch (err) {
    console.error('❌ Email tables creation error:', err.message);
  }
})();

// ─── HELPER: Get all admin emails from Supabase Auth ─────────────────
async function getAdminEmails() {
  try {
    const { data, error } = await supabase.auth.admin.listUsers();
    if (error) throw error;
    return data.users.map(u => u.email).filter(Boolean);
  } catch (err) {
    console.error('Failed to get admin emails:', err.message);
    return [];
  }
}

// ─── HELPER: Notify all admins about support messages ────────────────
async function notifyAdminsAboutSupport({ visitorName, visitorEmail, messageContent, conversationId }) {
  const adminEmails = await getAdminEmails();
  if (adminEmails.length === 0) {
    console.log('⚠️ No admin emails found for notification');
    return;
  }

  const emailData = buildSupportNotificationEmail({
    visitorName,
    visitorEmail,
    messageContent,
    conversationId,
  });

  // Send to all admins
  const results = await Promise.allSettled(
    adminEmails.map(email =>
      sendMail({
        to: email,
        subject: emailData.subject,
        html: emailData.html,
        text: emailData.text,
      })
    )
  );

  const sent = results.filter(r => r.status === 'fulfilled' && r.value.success).length;
  console.log(`📧 Support notification sent to ${sent}/${adminEmails.length} admins`);
}

// ─── HELPER: Create email draft for tracking update ──────────────────
async function createTrackingUpdateDraft({ trackingId, status, statusLabel, location, notes, pauseCategory, pauseReason }) {
  try {
    // Get subscribers for this tracking ID
    const { rows: subscribers } = await pool.query(
      'SELECT * FROM tracking_subscribers WHERE tracking_id = $1 AND is_active = TRUE',
      [trackingId]
    );

    if (subscribers.length === 0) return;

    // Create a draft for each subscriber
    for (const sub of subscribers) {
      const emailData = buildTrackingUpdateEmail({
        trackingId,
        status,
        statusLabel,
        location,
        notes,
        recipientName: sub.name,
        pauseCategory,
        pauseReason,
      });

      await pool.query(
        `INSERT INTO email_drafts (type, recipient_email, recipient_name, subject, html_body, text_body, status, related_tracking_id, metadata)
         VALUES ($1, $2, $3, $4, $5, $6, 'draft', $7, $8)`,
        [
          'tracking_update',
          sub.email,
          sub.name,
          emailData.subject,
          emailData.html,
          emailData.text,
          trackingId,
          JSON.stringify({ status, statusLabel, location, notes, pauseCategory, pauseReason }),
        ]
      );
    }

    console.log(`📝 Created ${subscribers.length} email draft(s) for ${trackingId} status: ${statusLabel}`);
  } catch (err) {
    console.error('Create tracking update draft error:', err.message);
  }
}

// ═══════════════════════════════════════════════════════════════════════
// PUBLIC: Subscribe to tracking updates
// ═══════════════════════════════════════════════════════════════════════

router.post('/subscribe', async (req, res) => {
  try {
    const { tracking_id, email, name } = req.body;

    if (!tracking_id || !email) {
      return res.status(400).json({ error: 'Le numéro de suivi et l’adresse e-mail sont requis.' });
    }

    // Validate email format
    if (!/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({ error: 'Adresse e-mail invalide.' });
    }

    // Verify tracking ID exists
    const { rows: shipmentRows } = await pool.query(
      'SELECT tracking_id FROM shipments WHERE tracking_id = $1',
      [tracking_id]
    );
    if (shipmentRows.length === 0) {
      return res.status(404).json({ error: 'Numéro de suivi invalide. Veuillez saisir un numéro valide.' });
    }

    // Upsert subscriber
    await pool.query(
      `INSERT INTO tracking_subscribers (tracking_id, email, name, is_active)
       VALUES ($1, $2, $3, TRUE)
       ON CONFLICT (tracking_id, email) DO UPDATE SET is_active = TRUE, name = COALESCE($3, tracking_subscribers.name)`,
      [tracking_id, email, name || null]
    );

    res.status(201).json({
      message: 'Inscription confirmée ! Vous recevrez les mises à jour par e-mail pour cette expédition.',
    });
  } catch (err) {
    console.error('Subscribe error:', err.message);
    res.status(500).json({ error: 'Impossible de finaliser l’inscription.' });
  }
});

// Public: Unsubscribe
router.post('/unsubscribe', async (req, res) => {
  try {
    const { tracking_id, email } = req.body;
    if (!tracking_id || !email) {
      return res.status(400).json({ error: 'Le numéro de suivi et l’adresse e-mail sont requis.' });
    }

    await pool.query(
      'UPDATE tracking_subscribers SET is_active = FALSE WHERE tracking_id = $1 AND email = $2',
      [tracking_id, email]
    );

    res.json({ message: 'Désinscription effectuée avec succès.' });
  } catch (err) {
    console.error('Unsubscribe error:', err.message);
    res.status(500).json({ error: 'Impossible de vous désinscrire.' });
  }
});

// ═══════════════════════════════════════════════════════════════════════
// ADMIN: List email drafts
// ═══════════════════════════════════════════════════════════════════════

router.get('/admin/drafts', authMiddleware, async (req, res) => {
  try {
    const { status, type, search } = req.query;
    let sql = 'SELECT * FROM email_drafts WHERE 1=1';
    const params = [];

    if (status && status !== 'all') {
      params.push(status);
      sql += ` AND status = $${params.length}`;
    }
    if (type && type !== 'all') {
      params.push(type);
      sql += ` AND type = $${params.length}`;
    }
    if (search) {
      params.push(`%${search}%`);
      sql += ` AND (recipient_email ILIKE $${params.length} OR recipient_name ILIKE $${params.length} OR subject ILIKE $${params.length})`;
    }

    sql += ' ORDER BY created_at DESC LIMIT 100';
    const { rows: drafts } = await pool.query(sql, params);

    // Get counts
    const { rows: [counts] } = await pool.query(`
      SELECT
        COUNT(*) FILTER (WHERE status = 'draft') as draft_count,
        COUNT(*) FILTER (WHERE status = 'sent') as sent_count,
        COUNT(*) FILTER (WHERE status = 'cancelled') as cancelled_count,
        COUNT(*) as total
      FROM email_drafts
    `);

    res.json({ drafts, counts });
  } catch (err) {
    console.error('List drafts error:', err.message);
    res.status(500).json({ error: 'Impossible de charger les brouillons.' });
  }
});

// ADMIN: Get single draft
router.get('/admin/drafts/:id', authMiddleware, async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM email_drafts WHERE id = $1', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Brouillon introuvable.' });
    res.json({ draft: rows[0] });
  } catch (err) {
    console.error('Get draft error:', err.message);
    res.status(500).json({ error: 'Impossible de charger le brouillon.' });
  }
});

// ADMIN: Update draft (edit subject/body before sending)
router.put('/admin/drafts/:id', authMiddleware, async (req, res) => {
  try {
    const { subject, html_body, text_body } = req.body;
    const { rows } = await pool.query(
      `UPDATE email_drafts SET
        subject = COALESCE($1, subject),
        html_body = COALESCE($2, html_body),
        text_body = COALESCE($3, text_body)
      WHERE id = $4 AND status = 'draft' RETURNING *`,
      [subject || null, html_body || null, text_body || null, req.params.id]
    );
    if (!rows[0]) return res.status(404).json({ error: 'Brouillon introuvable ou déjà envoyé.' });
    res.json({ draft: rows[0], message: 'Brouillon mis à jour.' });
  } catch (err) {
    console.error('Update draft error:', err.message);
    res.status(500).json({ error: 'Impossible de mettre à jour le brouillon.' });
  }
});

// ADMIN: Confirm and send a draft
router.post('/admin/drafts/:id/send', authMiddleware, async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM email_drafts WHERE id = $1', [req.params.id]);
    const draft = rows[0];
    if (!draft) return res.status(404).json({ error: 'Brouillon introuvable.' });
    if (draft.status === 'sent') return res.status(400).json({ error: 'Cet e-mail a déjà été envoyé.' });

    // Send the email
    const result = await sendMail({
      to: draft.recipient_email,
      subject: draft.subject,
      html: draft.html_body,
      text: draft.text_body,
    });

    if (result.success) {
      await pool.query(
        "UPDATE email_drafts SET status = 'sent', sent_at = NOW() WHERE id = $1",
        [draft.id]
      );
      res.json({ message: 'E-mail envoyé avec succès !', messageId: result.messageId });
    } else {
      res.status(500).json({ error: `Échec de l’envoi : ${result.error}` });
    }
  } catch (err) {
    console.error('Send draft error:', err.message);
    res.status(500).json({ error: 'Impossible d’envoyer l’e-mail.' });
  }
});

// ADMIN: Cancel a draft
router.patch('/admin/drafts/:id/cancel', authMiddleware, async (req, res) => {
  try {
    const { rows } = await pool.query(
      "UPDATE email_drafts SET status = 'cancelled' WHERE id = $1 AND status = 'draft' RETURNING *",
      [req.params.id]
    );
    if (!rows[0]) return res.status(404).json({ error: 'Brouillon introuvable ou déjà traité.' });
    res.json({ message: 'Brouillon annulé.' });
  } catch (err) {
    console.error('Cancel draft error:', err.message);
    res.status(500).json({ error: 'Impossible d’annuler le brouillon.' });
  }
});

// ADMIN: Delete a draft
router.delete('/admin/drafts/:id', authMiddleware, async (req, res) => {
  try {
    const { rows } = await pool.query('DELETE FROM email_drafts WHERE id = $1 RETURNING id', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Brouillon introuvable.' });
    res.json({ message: 'Brouillon supprimé.' });
  } catch (err) {
    console.error('Delete draft error:', err.message);
    res.status(500).json({ error: 'Impossible de supprimer le brouillon.' });
  }
});

// ADMIN: Get subscribers for a tracking ID
router.get('/admin/subscribers', authMiddleware, async (req, res) => {
  try {
    const { tracking_id } = req.query;
    let sql = 'SELECT * FROM tracking_subscribers WHERE is_active = TRUE';
    const params = [];
    if (tracking_id) {
      params.push(tracking_id);
      sql += ` AND tracking_id = $${params.length}`;
    }
    sql += ' ORDER BY subscribed_at DESC';
    const { rows } = await pool.query(sql, params);
    res.json({ subscribers: rows });
  } catch (err) {
    console.error('List subscribers error:', err.message);
    res.status(500).json({ error: 'Impossible de charger les abonnés.' });
  }
});

module.exports = router;
module.exports.notifyAdminsAboutSupport = notifyAdminsAboutSupport;
module.exports.createTrackingUpdateDraft = createTrackingUpdateDraft;
