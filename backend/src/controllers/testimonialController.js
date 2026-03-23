const pool = require('../config/db');

exports.getPublic = async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM testimonials WHERE is_active=true ORDER BY is_featured DESC, created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAll = async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM testimonials ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.create = async (req, res) => {
  const { name, country, university, content, rating, is_featured, avatar_url } = req.body;
  try {
    const { rows } = await pool.query(
      `INSERT INTO testimonials (name, country, university, content, rating, is_featured, avatar_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [name, country, university, content, rating || 5, is_featured || false, avatar_url]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  const { name, country, university, content, rating, is_featured, is_active, avatar_url } = req.body;
  try {
    const { rows } = await pool.query(
      `UPDATE testimonials SET name=$1,country=$2,university=$3,content=$4,rating=$5,
       is_featured=$6,is_active=$7,avatar_url=$8 WHERE id=$9 RETURNING *`,
      [name, country, university, content, rating, is_featured, is_active, avatar_url, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteOne = async (req, res) => {
  try {
    await pool.query('DELETE FROM testimonials WHERE id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
