const express = require('express');
const bcrypt = require('bcryptjs');
const { pool, supabase } = require('../db');
const { authMiddleware, generateToken, isAllowedAdmin } = require('../middleware/auth');

// Local test environment only (local-dev/): sign in against the legacy
// `users` table instead of Supabase Auth. Never enable this in production.
const LEGACY_LOGIN = process.env.ALLOW_LEGACY_LOGIN === 'true';

const router = express.Router();

// Password strength validator
function validatePassword(pw) {
  if (!pw || pw.length < 8) return 'Le mot de passe doit contenir au moins 8 caractères.';
  if (pw.length > 128) return 'Le mot de passe doit contenir moins de 128 caractères.';
  if (!/[A-Z]/.test(pw)) return 'Le mot de passe doit contenir au moins une majuscule.';
  if (!/[a-z]/.test(pw)) return 'Le mot de passe doit contenir au moins une minuscule.';
  if (!/[0-9]/.test(pw)) return 'Le mot de passe doit contenir au moins un chiffre.';
  return null;
}

// Input sanitizer — trim + limit length
function sanitize(str, maxLen = 255) {
  if (typeof str !== 'string') return str;
  return str.trim().slice(0, maxLen);
}

// POST /api/auth/register — admin-only (must be logged in as admin to create new users)
router.post('/register', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Seuls les administrateurs peuvent enregistrer de nouveaux utilisateurs.' });
    }

    const username = sanitize(req.body.username, 50);
    const email = sanitize(req.body.email, 100);
    const password = req.body.password;
    const full_name = sanitize(req.body.full_name, 100);
    const phone = sanitize(req.body.phone, 30);

    if (!username || !email || !password || !full_name) {
      return res.status(400).json({ error: 'Les champs nom d’utilisateur, e-mail, mot de passe et nom complet sont requis.' });
    }

    const pwError = validatePassword(password);
    if (pwError) return res.status(400).json({ error: pwError });

    const { rows: existing } = await pool.query('SELECT id FROM users WHERE username = $1 OR email = $2', [username, email]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Ce nom d’utilisateur ou cet e-mail existe déjà.' });
    }

    const hash = await bcrypt.hash(password, 12);

    const { rows: inserted } = await pool.query(
      'INSERT INTO users (username, email, password, full_name, phone) VALUES ($1, $2, $3, $4, $5) RETURNING id, username, email, full_name, role, created_at',
      [username, email, hash, full_name, phone || null]
    );

    const user = inserted[0];
    const token = generateToken(user);

    res.status(201).json({ user, token });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Erreur interne du serveur.' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const username = sanitize(req.body.username, 100);
    const password = req.body.password;

    if (!username || !password) {
      return res.status(400).json({ error: 'L’e-mail et le mot de passe sont requis.' });
    }

    if (LEGACY_LOGIN) {
      const { rows } = await pool.query('SELECT * FROM users WHERE email = $1 OR username = $1', [username]);
      const user = rows[0];
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: 'Identifiants invalides.' });
      }
      return res.json({
        user: { id: user.id, email: user.email, full_name: user.full_name, role: user.role, phone: user.phone },
        token: generateToken(user),
      });
    }

    if (!supabase) {
      return res.status(500).json({ error: 'Configuration Supabase manquante sur le serveur (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).' });
    }

    // Authenticate via Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email: username,
      password: password,
    });

    if (error || !data?.user || !data?.session) {
      return res.status(401).json({ error: 'Identifiants invalides.' });
    }
    if (!isAllowedAdmin(data.user)) {
      return res.status(403).json({ error: 'Ce compte n’est pas autorisé à utiliser le tableau de bord administrateur.' });
    }

    // Supabase Auth succeeded — return both access + refresh tokens
    res.json({
      user: {
        id: data.user.id,
        email: data.user.email,
        full_name: data.user.user_metadata?.full_name || 'Administrateur',
        role: 'admin'
      },
      token: data.session.access_token,
      refresh_token: data.session.refresh_token,
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Erreur interne du serveur.' });
  }
});

// GET /api/auth/me
router.get('/me', authMiddleware, async (req, res) => {
  try {
    // Supabase Auth user — fetch live metadata from Supabase
    if (!req.user.username && req.user.email) {
      const { data, error } = await supabase.auth.admin.getUserById(req.user.id);
      const supaUser = data?.user;
      return res.json({
        user: {
          id: req.user.id,
          email: req.user.email,
          full_name: supaUser?.user_metadata?.full_name || supaUser?.email?.split('@')[0] || 'Administrateur',
          phone: supaUser?.user_metadata?.phone || null,
          role: 'admin',
          created_at: supaUser?.created_at || new Date().toISOString()
        }
      });
    }

    // Legacy JWT user
    const { rows } = await pool.query('SELECT id, username, email, full_name, role, phone, avatar, created_at FROM users WHERE id = $1', [req.user.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Utilisateur introuvable.' });
    res.json({ user: rows[0] });
  } catch (err) {
    console.error('Get profile error:', err);
    res.status(500).json({ error: 'Erreur interne du serveur.' });
  }
});

// PUT /api/auth/me
router.put('/me', authMiddleware, async (req, res) => {
  try {
    const { full_name, email, phone, avatar } = req.body;

    // Supabase Auth user — update metadata via Supabase Admin API
    if (!req.user.username && req.user.email) {
      const updateData = {};
      if (email) updateData.email = email;
      updateData.data = {
        full_name: full_name || req.user.full_name || 'Administrateur',
        phone: phone || null,
      };

      const { data, error } = await supabase.auth.admin.updateUserById(req.user.id, updateData);
      if (error) return res.status(500).json({ error: 'Impossible de mettre à jour le profil : ' + error.message });

      return res.json({
        user: {
          id: req.user.id,
          email: data.user.email,
          full_name: data.user.user_metadata?.full_name || 'Administrateur',
          phone: data.user.user_metadata?.phone || null,
          role: 'admin',
          created_at: data.user.created_at,
        }
      });
    }

    // Legacy JWT user
    await pool.query(
      'UPDATE users SET full_name = COALESCE($1, full_name), email = COALESCE($2, email), phone = COALESCE($3, phone), avatar = COALESCE($4, avatar) WHERE id = $5',
      [full_name || null, email || null, phone || null, avatar || null, req.user.id]
    );
    const { rows } = await pool.query('SELECT id, username, email, full_name, role, phone, avatar, created_at FROM users WHERE id = $1', [req.user.id]);
    res.json({ user: rows[0] });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ error: 'Erreur interne du serveur.' });
  }
});

// PUT /api/auth/password
router.put('/password', authMiddleware, async (req, res) => {
  try {
    const { current_password, new_password } = req.body;
    if (!current_password || !new_password) {
      return res.status(400).json({ error: 'Le mot de passe actuel et le nouveau mot de passe sont requis.' });
    }

    if (new_password.length < 6) {
      return res.status(400).json({ error: 'Le nouveau mot de passe doit contenir au moins 6 caractères.' });
    }

    // Legacy (users table) account
    if (req.user.username) {
      const { rows } = await pool.query('SELECT password FROM users WHERE id = $1', [req.user.id]);
      if (!rows[0] || !(await bcrypt.compare(current_password, rows[0].password))) {
        return res.status(401).json({ error: 'Le mot de passe actuel est incorrect.' });
      }
      const hash = await bcrypt.hash(new_password, 12);
      await pool.query('UPDATE users SET password = $1 WHERE id = $2', [hash, req.user.id]);
      return res.json({ message: 'Mot de passe mis à jour avec succès.' });
    }

    // Verify current password via Supabase Auth
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: req.user.email,
      password: current_password,
    });

    if (signInError) {
      return res.status(401).json({ error: 'Le mot de passe actuel est incorrect.' });
    }

    // Update password via Supabase Admin API
    const { error: updateError } = await supabase.auth.admin.updateUserById(req.user.id, {
      password: new_password,
    });

    if (updateError) {
      return res.status(500).json({ error: 'Échec de la mise à jour du mot de passe. ' + updateError.message });
    }

    res.json({ message: 'Mot de passe mis à jour avec succès.' });
  } catch (err) {
    console.error('Password change error:', err);
    res.status(500).json({ error: 'Erreur interne du serveur.' });
  }
});

// POST /api/auth/refresh — exchange a refresh token for a new access token
router.post('/refresh', async (req, res) => {
  try {
    const { refresh_token } = req.body;
    if (!refresh_token) {
      return res.status(400).json({ error: 'refresh_token est requis.' });
    }

    const { data, error } = await supabase.auth.refreshSession({ refresh_token });

    if (error || !data?.session) {
      return res.status(401).json({ error: 'Jeton de rafraîchissement invalide ou expiré. Veuillez vous reconnecter.' });
    }
    if (!isAllowedAdmin(data.user)) {
      return res.status(403).json({ error: 'Ce compte n’est pas autorisé à utiliser le tableau de bord administrateur.' });
    }

    res.json({
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token,
      user: {
        id: data.user.id,
        email: data.user.email,
        full_name: data.user.user_metadata?.full_name || 'Administrateur',
        role: 'admin',
      },
    });
  } catch (err) {
    console.error('Token refresh error:', err);
    res.status(500).json({ error: 'Erreur interne du serveur.' });
  }
});

// POST /api/auth/logout-all — revoke every session of the current admin (all devices)
router.post('/logout-all', authMiddleware, async (req, res) => {
  try {
    if (req.user.username) {
      // Legacy tokens are stateless; nothing to revoke server-side.
      return res.json({ message: 'Déconnecté.' });
    }
    const token = (req.headers.authorization || '').split(' ')[1];
    const { error } = await supabase.auth.admin.signOut(token, 'global');
    if (error) return res.status(500).json({ error: 'Impossible de déconnecter les autres sessions : ' + error.message });
    res.json({ message: 'Déconnecté de tous les appareils.' });
  } catch (err) {
    console.error('Logout-all error:', err);
    res.status(500).json({ error: 'Erreur interne du serveur.' });
  }
});

module.exports = router;
