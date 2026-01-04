import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import bodyParser from 'body-parser';
import crypto from 'crypto';

const app = express();
const PORT = 5000;

/* =====================
   MIDDLEWARE
===================== */
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));

/* =====================
   DATABASE
===================== */
const db = await mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'o2group_db',
  waitForConnections: true,
  connectionLimit: 10
});

// Test DB connection
try {
  const conn = await db.getConnection();
  console.log('✅ MySQL connected');
  conn.release();
} catch (err) {
  console.error('❌ MySQL connection failed:', err.message);
}

/* =====================
   TABLE INIT (SAFE)
===================== */
await db.query(`
CREATE TABLE IF NOT EXISTS companies (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  short_description TEXT,
  full_description TEXT,
  image_url LONGTEXT,
  banner_url LONGTEXT,
  external_link VARCHAR(255),
  tags LONGTEXT,
  contact_phone VARCHAR(50),
  contact_email VARCHAR(100),
  contact_address TEXT
)`);

await db.query(`
CREATE TABLE IF NOT EXISTS jobs (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(255),
  department VARCHAR(100),
  company_name VARCHAR(255),
  location VARCHAR(100),
  type VARCHAR(50),
  posted_date VARCHAR(50),
  description TEXT,
  requirements LONGTEXT,
  responsibilities LONGTEXT
)`);

await db.query(`
CREATE TABLE IF NOT EXISTS applicants (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  applied_for VARCHAR(255),
  company_name VARCHAR(255),
  status VARCHAR(50),
  applied_date VARCHAR(50),
  resume_url TEXT
)`);

await db.query(`
CREATE TABLE IF NOT EXISTS inquiries (
  id VARCHAR(50) PRIMARY KEY,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(100),
  message TEXT,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`);

await db.query(`
CREATE TABLE IF NOT EXISTS md_profile (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  title VARCHAR(255),
  image_url LONGTEXT,
  memorial_message TEXT,
  quote TEXT,
  is_visible TINYINT
)`);

/* Seed MD Profile if empty */
await db.query(`
  INSERT IGNORE INTO md_profile (id, name, title, image_url, memorial_message, quote, is_visible)
  VALUES (1, 
    'Late Shri Anant Sharma', 
    'Founder & Managing Director', 
    'https://picsum.photos/id/1005/600/800', 
    'A visionary leader whose legacy of compassion, integrity, and innovation continues to guide the O2 Group family every day.', 
    'Success is not just about growing wealth, but about growing people and communities together.', 
    1
  )
`);

await db.query(`
CREATE TABLE IF NOT EXISTS company_products (
  id VARCHAR(50) PRIMARY KEY,
  company_id VARCHAR(50),
  product_name VARCHAR(255),
  product_image_url LONGTEXT,
  flipkart_url VARCHAR(255),
  amazon_url VARCHAR(255),
  is_active TINYINT DEFAULT 1,
  is_featured TINYINT DEFAULT 0,
  badges LONGTEXT,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)`);

console.log('✅ Tables verified');

/* =====================
   API ROUTES
===================== */
/* ---- JOBS ---- */
app.get('/api/jobs', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM jobs ORDER BY posted_date DESC');
  res.json(rows.map(j => ({
    ...j,
    requirements: j.requirements ? JSON.parse(j.requirements) : [],
    responsibilities: j.responsibilities ? JSON.parse(j.responsibilities) : [],
    company: j.company_name,
    postedDate: j.posted_date
  })));
});

app.post('/api/jobs', async (req, res) => {
  try {
    const id = crypto.randomUUID();
    const {
      title, department, company, location,
      type, description, postedDate,
      requirements, responsibilities
    } = req.body;

    await db.query(`
      INSERT INTO jobs
      (id, title, department, company_name, location, type, description, posted_date, requirements, responsibilities)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      id,
      title,
      department,
      company,
      location,
      type,
      description,
      postedDate || new Date().toISOString(),
      JSON.stringify(requirements || []),
      JSON.stringify(responsibilities || [])
    ]);

    res.json({ message: 'Job created', id });
  } catch (err) {
    console.error('Job create error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/jobs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title, department, company, location,
      type, description, requirements, responsibilities
    } = req.body;

    await db.query(`
      UPDATE jobs SET
      title=?, department=?, company_name=?, location=?, type=?, description=?, requirements=?, responsibilities=?
      WHERE id=?
    `, [
      title,
      department,
      company,
      location,
      type,
      description,
      JSON.stringify(requirements || []),
      JSON.stringify(responsibilities || []),
      id
    ]);

    res.json({ message: 'Job updated' });
  } catch (err) {
    console.error('Job update error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/jobs/:id', async (req, res) => {
  console.log(`Deleting job with ID: ${req.params.id}`);
  await db.query('DELETE FROM jobs WHERE id = ?', [req.params.id]);
  res.json({ message: 'Job deleted' });
});





/* ---- APPLICANTS ---- */
app.get('/api/applicants', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM applicants ORDER BY applied_date DESC');
  res.json(rows.map(a => ({
    ...a,
    company: a.company_name,
    appliedFor: a.applied_for,
    appliedDate: a.applied_date,
    resumeUrl: a.resume_url
  })));
});

app.post('/api/applicants', async (req, res) => {
  try {
    const id = crypto.randomUUID();
    const {
      name, email, phone,
      appliedFor, company,
      status, appliedDate, resumeUrl
    } = req.body;

    await db.query(`
      INSERT INTO applicants
      (id, name, email, phone, applied_for, company_name, status, applied_date, resume_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      id,
      name,
      email,
      phone,
      appliedFor,
      company,
      status || 'new',
      appliedDate || new Date().toISOString(),
      resumeUrl || ''
    ]);

    res.json({ message: 'Application saved', id });
  } catch (err) {
    console.error('Applicant create error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/applicants/:id/status', async (req, res) => {
  await db.query(
    'UPDATE applicants SET status=? WHERE id=?',
    [req.body.status, req.params.id]
  );
  res.json({ message: 'Status updated' });
  res.json({ message: 'Status updated' });
});

app.delete('/api/applicants/:id', async (req, res) => {
  await db.query('DELETE FROM applicants WHERE id = ?', [req.params.id]);
  res.json({ message: 'Applicant deleted' });
});




/* ---- COMPANIES ---- */
app.get('/api/companies', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM companies');
  res.json(rows.map(c => ({
    ...c,
    bannerUrl: c.banner_url,
    imageUrl: c.image_url,
    externalLink: c.external_link,
    tags: c.tags ? JSON.parse(c.tags) : [],
    contact: {
      phone: c.contact_phone,
      email: c.contact_email,
      address: c.contact_address
    }
  })));
});

app.post('/api/companies', async (req, res) => {
  try {
    const id = crypto.randomUUID();
    const { name, slug, shortDescription, fullDescription, imageUrl, bannerUrl, externalLink, tags, contact } = req.body;

    await db.query(`
      INSERT INTO companies
      (id, name, slug, short_description, full_description, image_url, banner_url, external_link, tags, contact_phone, contact_email, contact_address)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      id,
      name,
      slug,
      shortDescription,
      fullDescription,
      imageUrl,
      bannerUrl,
      externalLink,
      JSON.stringify(tags || []),
      contact?.phone || null,
      contact?.email || null,
      contact?.address || null
    ]);

    res.json({ message: 'Company created', id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/companies/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, shortDescription, fullDescription, imageUrl, bannerUrl, externalLink, tags, contact } = req.body;

    console.log(`Updating company ${id}. Payload size: ~${JSON.stringify(req.body).length} bytes`);

    await db.query(`
      UPDATE companies SET
      name=?, slug=?, short_description=?, full_description=?, image_url=?, banner_url=?, external_link=?, tags=?, contact_phone=?, contact_email=?, contact_address=?
      WHERE id=?
    `, [
      name,
      slug,
      shortDescription,
      fullDescription,
      imageUrl,
      bannerUrl,
      externalLink,
      JSON.stringify(tags || []),
      contact?.phone || null,
      contact?.email || null,
      contact?.address || null,
      id
    ]);

    res.json({ message: 'Company updated' });
  } catch (err) {
    console.error('Company update error:', err);
    res.status(500).json({ error: err.message });
  }
});


/* ---- PRODUCTS ---- */
app.get('/api/products', async (req, res) => {
  const { companyId } = req.query;
  let query = 'SELECT * FROM company_products';
  const params = [];

  if (companyId) {
    query += ' WHERE company_id = ?';
    params.push(companyId);
  }

  query += ' ORDER BY sort_order ASC, created_at DESC';

  const [rows] = await db.query(query, params);
  res.json(rows.map(p => ({
    ...p,
    companyId: p.company_id,
    productName: p.product_name,
    productImageUrl: p.product_image_url,
    flipkartUrl: p.flipkart_url,
    amazonUrl: p.amazon_url,
    isActive: !!p.is_active,
    isFeatured: !!p.is_featured,
    badges: p.badges ? JSON.parse(p.badges) : [],
    sortOrder: p.sort_order
  })));
});

app.post('/api/products', async (req, res) => {
  try {
    const id = crypto.randomUUID();
    const {
      companyId, productName, productImageUrl,
      flipkartUrl, amazonUrl, isActive, sortOrder,
      isFeatured, badges
    } = req.body;

    await db.query(`
      INSERT INTO company_products
      (id, company_id, product_name, product_image_url, flipkart_url, amazon_url, is_active, sort_order, is_featured, badges)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      id, companyId, productName, productImageUrl,
      flipkartUrl, amazonUrl, isActive ? 1 : 0, sortOrder || 0,
      isFeatured ? 1 : 0, JSON.stringify(badges || [])
    ]);

    res.json({ message: 'Product created', id });
  } catch (err) {
    console.error('Product create error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      productName, productImageUrl,
      flipkartUrl, amazonUrl, isActive, sortOrder,
      isFeatured, badges
    } = req.body;

    await db.query(`
      UPDATE company_products SET
      product_name=?, product_image_url=?, flipkart_url=?, amazon_url=?, is_active=?, sort_order=?, is_featured=?, badges=?
      WHERE id=?
    `, [
      productName, productImageUrl,
      flipkartUrl, amazonUrl, isActive ? 1 : 0, sortOrder || 0,
      isFeatured ? 1 : 0, JSON.stringify(badges || []),
      id
    ]);

    res.json({ message: 'Product updated' });
  } catch (err) {
    console.error('Product update error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  await db.query('DELETE FROM company_products WHERE id = ?', [req.params.id]);
  res.json({ message: 'Product deleted' });
});


/* ---- INQUIRIES ---- */
app.post('/api/inquiries', async (req, res) => {
  const { firstName, lastName, email, message } = req.body;
  await db.query(
    'INSERT INTO inquiries VALUES (?, ?, ?, ?, ?, ?, NOW())',
    [crypto.randomUUID(), firstName, lastName, email, message, 'new']
  );
  res.json({ message: 'Inquiry saved' });
});

/* ---- MD PROFILE ---- */
app.get('/api/md-profile', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM md_profile WHERE id = 1');
  if (rows.length > 0) {
    const p = rows[0];
    res.json({
      name: p.name,
      title: p.title,
      imageUrl: p.image_url,
      memorialMessage: p.memorial_message,
      quote: p.quote,
      isVisible: !!p.is_visible
    });
  } else {
    res.json(null);
  }
});

app.post('/api/md-profile', async (req, res) => {
  const { name, title, imageUrl, memorialMessage, quote, isVisible } = req.body;
  // Upsert id=1
  await db.query(`
    INSERT INTO md_profile (id, name, title, image_url, memorial_message, quote, is_visible)
    VALUES (1, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
    name=?, title=?, image_url=?, memorial_message=?, quote=?, is_visible=?
  `, [
    name, title, imageUrl, memorialMessage, quote, isVisible,
    name, title, imageUrl, memorialMessage, quote, isVisible
  ]);
  res.json({ message: 'Profile saved' });
});

/* =====================
   SERVER START
===================== */
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
