const pool = require('../config/db');

// --- SERVICES ---
exports.getServices = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM services WHERE is_active=true ORDER BY sort_order');
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.getAllServices = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM services ORDER BY sort_order');
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.createService = async (req, res) => {
  const { title, description, icon, sort_order } = req.body;
  try {
    const { rows } = await pool.query(
      'INSERT INTO services (title,description,icon,sort_order) VALUES ($1,$2,$3,$4) RETURNING *',
      [title, description, icon, sort_order || 0]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.updateService = async (req, res) => {
  const { title, description, icon, is_active, sort_order } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE services SET title=$1,description=$2,icon=$3,is_active=$4,sort_order=$5 WHERE id=$6 RETURNING *',
      [title, description, icon, is_active, sort_order, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.deleteService = async (req, res) => {
  try {
    await pool.query('DELETE FROM services WHERE id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

// --- DESTINATIONS ---
exports.getDestinations = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM destinations WHERE is_active=true ORDER BY sort_order');
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.getAllDestinations = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM destinations ORDER BY sort_order');
    res.json(rows);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.createDestination = async (req, res) => {
  const { country, flag_emoji, description, image_url, sort_order } = req.body;
  try {
    const { rows } = await pool.query(
      'INSERT INTO destinations (country,flag_emoji,description,image_url,sort_order) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [country, flag_emoji, description, image_url, sort_order || 0]
    );
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.updateDestination = async (req, res) => {
  const { country, flag_emoji, description, image_url, is_active, sort_order } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE destinations SET country=$1,flag_emoji=$2,description=$3,image_url=$4,is_active=$5,sort_order=$6 WHERE id=$7 RETURNING *',
      [country, flag_emoji, description, image_url, is_active, sort_order, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.deleteDestination = async (req, res) => {
  try {
    await pool.query('DELETE FROM destinations WHERE id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

// --- SETTINGS ---
exports.getSettings = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT key, value FROM site_settings');
    const settings = {};
    rows.forEach(r => { settings[r.key] = r.value; });
    res.json(settings);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.updateSettings = async (req, res) => {
  const settings = req.body;
  try {
    for (const [key, value] of Object.entries(settings)) {
      await pool.query(
        'INSERT INTO site_settings (key,value) VALUES ($1,$2) ON CONFLICT (key) DO UPDATE SET value=$2, updated_at=NOW()',
        [key, value]
      );
    }
    res.json({ message: 'Settings updated' });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};
