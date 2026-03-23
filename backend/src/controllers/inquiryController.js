const pool = require('../config/db');

exports.create = async (req, res) => {
  const { name, email, phone, service, destination, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ message: 'Name, email and message are required' });
  try {
    const { rows } = await pool.query(
      `INSERT INTO inquiries (name, email, phone, service, destination, message)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [name, email, phone, service, destination, message]
    );
    res.status(201).json({ message: 'Inquiry submitted successfully', inquiry: rows[0] });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getAll = async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const offset = (page - 1) * limit;
  try {
    let q = 'SELECT * FROM inquiries';
    const params = [];
    if (status) { q += ' WHERE status = $1'; params.push(status); }
    q += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit, offset);
    const { rows } = await pool.query(q, params);
    const count = await pool.query('SELECT COUNT(*) FROM inquiries' + (status ? ' WHERE status = $1' : ''), status ? [status] : []);
    res.json({ inquiries: rows, total: parseInt(count.rows[0].count), page: parseInt(page), limit: parseInt(limit) });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM inquiries WHERE id = $1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateStatus = async (req, res) => {
  const { status, notes } = req.body;
  try {
    const { rows } = await pool.query(
      `UPDATE inquiries SET status=$1, notes=$2, updated_at=NOW() WHERE id=$3 RETURNING *`,
      [status, notes, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteOne = async (req, res) => {
  try {
    await pool.query('DELETE FROM inquiries WHERE id = $1', [req.params.id]);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.stats = async (req, res) => {
  try {
    const total = await pool.query('SELECT COUNT(*) FROM inquiries');
    const newCount = await pool.query("SELECT COUNT(*) FROM inquiries WHERE status='new'");
    const contacted = await pool.query("SELECT COUNT(*) FROM inquiries WHERE status='contacted'");
    const converted = await pool.query("SELECT COUNT(*) FROM inquiries WHERE status='converted'");
    const recent = await pool.query('SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 5');
    res.json({
      total: parseInt(total.rows[0].count),
      new: parseInt(newCount.rows[0].count),
      contacted: parseInt(contacted.rows[0].count),
      converted: parseInt(converted.rows[0].count),
      recent: recent.rows,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
