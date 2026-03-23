require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function initDb() {
  const client = await pool.connect();
  try {
    console.log('Initializing database...');

    await client.query(`
      CREATE TABLE IF NOT EXISTS admins (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) DEFAULT 'admin',
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS inquiries (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        phone VARCHAR(20),
        service VARCHAR(100),
        destination VARCHAR(100),
        message TEXT NOT NULL,
        status VARCHAR(20) DEFAULT 'new',
        notes TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS testimonials (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(100) NOT NULL,
        country VARCHAR(100),
        university VARCHAR(150),
        content TEXT NOT NULL,
        rating INTEGER DEFAULT 5,
        avatar_url VARCHAR(255),
        is_featured BOOLEAN DEFAULT false,
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        excerpt TEXT,
        content TEXT NOT NULL,
        cover_image VARCHAR(255),
        category VARCHAR(100),
        is_published BOOLEAN DEFAULT false,
        author_id UUID REFERENCES admins(id),
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS services (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title VARCHAR(150) NOT NULL,
        description TEXT,
        icon VARCHAR(50),
        is_active BOOLEAN DEFAULT true,
        sort_order INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS destinations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        country VARCHAR(100) NOT NULL,
        flag_emoji VARCHAR(10),
        description TEXT,
        image_url VARCHAR(255),
        is_active BOOLEAN DEFAULT true,
        sort_order INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        key VARCHAR(100) UNIQUE NOT NULL,
        value TEXT,
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // Seed admin
    const bcrypt = require('bcryptjs');
    const hash = await bcrypt.hash('admin123', 10);
    await client.query(`
      INSERT INTO admins (name, email, password, role)
      VALUES ('Super Admin', 'admin@nexera.com', $1, 'superadmin')
      ON CONFLICT (email) DO NOTHING;
    `, [hash]);

    // Seed services
    const services = [
      { title: 'Study Abroad Counselling', description: 'Expert guidance for your overseas education journey.', icon: 'GraduationCap', sort_order: 1 },
      { title: 'University Admission', description: 'End-to-end application and admission support.', icon: 'School', sort_order: 2 },
      { title: 'Visa Assistance', description: 'Comprehensive visa application and documentation help.', icon: 'FileText', sort_order: 3 },
      { title: 'IELTS / TOEFL Prep', description: 'Intensive test preparation with expert coaches.', icon: 'BookOpen', sort_order: 4 },
      { title: 'Scholarship Guidance', description: 'Find and apply for scholarships that suit your profile.', icon: 'Award', sort_order: 5 },
      { title: 'Pre-Departure Support', description: 'Everything you need before you fly — travel, housing & more.', icon: 'Plane', sort_order: 6 },
    ];
    for (const s of services) {
      await client.query(`
        INSERT INTO services (title, description, icon, sort_order)
        VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING;
      `, [s.title, s.description, s.icon, s.sort_order]);
    }

    // Seed destinations
    const destinations = [
      { country: 'Australia', flag_emoji: '🇦🇺', description: 'World-class universities with vibrant student life.' },
      { country: 'Canada', flag_emoji: '🇨🇦', description: 'Affordable quality education with PR pathways.' },
      { country: 'United Kingdom', flag_emoji: '🇬🇧', description: 'Historic universities with global recognition.' },
      { country: 'United States', flag_emoji: '🇺🇸', description: 'Top-ranked Ivy League and research universities.' },
      { country: 'Germany', flag_emoji: '🇩🇪', description: 'Tuition-free public universities with strong engineering programs.' },
      { country: 'New Zealand', flag_emoji: '🇳🇿', description: 'Safe, beautiful and welcoming to international students.' },
    ];
    for (let i = 0; i < destinations.length; i++) {
      const d = destinations[i];
      await client.query(`
        INSERT INTO destinations (country, flag_emoji, description, sort_order)
        VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING;
      `, [d.country, d.flag_emoji, d.description, i + 1]);
    }

    // Seed testimonials
    const testimonials = [
      { name: 'Priya Sharma', country: 'Australia', university: 'University of Melbourne', content: 'Nexera made my dream of studying in Australia a reality. Their visa guidance was spot on!', rating: 5, is_featured: true },
      { name: 'Rahul Thapa', country: 'Canada', university: 'University of Toronto', content: 'From IELTS prep to scholarship applications — Nexera handled it all professionally.', rating: 5, is_featured: true },
      { name: 'Sita Gurung', country: 'UK', university: 'University of Edinburgh', content: 'Outstanding support throughout my UK visa process. Highly recommended!', rating: 5, is_featured: true },
    ];
    for (const t of testimonials) {
      await client.query(`
        INSERT INTO testimonials (name, country, university, content, rating, is_featured)
        VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT DO NOTHING;
      `, [t.name, t.country, t.university, t.content, t.rating, t.is_featured]);
    }

    // Seed settings
    const settings = [
      { key: 'phone', value: '+977 1 5970315' },
      { key: 'email', value: 'info@nexera.com.np' },
      { key: 'address', value: 'Kathmandu, Nepal' },
      { key: 'hero_title', value: 'Your Gateway to Global Education' },
      { key: 'hero_subtitle', value: 'Expert consulting for study abroad, visa assistance, and university admissions.' },
    ];
    for (const s of settings) {
      await client.query(`
        INSERT INTO site_settings (key, value)
        VALUES ($1, $2) ON CONFLICT (key) DO NOTHING;
      `, [s.key, s.value]);
    }

    console.log('✅ Database initialized successfully!');
    console.log('📧 Admin login: admin@nexera.com / admin123');
  } catch (err) {
    console.error('Error initializing DB:', err);
  } finally {
    client.release();
    await pool.end();
  }
}

initDb();
