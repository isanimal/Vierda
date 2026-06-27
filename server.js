import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import initSqlJs from "sql.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const port = Number(process.env.PORT || 8834);

const SQL = await initSqlJs({
  locateFile: (file) => path.join(__dirname, "node_modules", "sql.js", "dist", file),
});

const db = new SQL.Database();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

function rows(sql) {
  const result = db.exec(sql);
  if (!result.length) return [];
  const { columns, values } = result[0];
  return values.map((value) =>
    Object.fromEntries(columns.map((column, index) => [column, value[index]]))
  );
}

function row(sql) {
  return rows(sql)[0] || null;
}

function escapeSeed(value) {
  return String(value).replaceAll("'", "''");
}

function insert(table, item) {
  const keys = Object.keys(item);
  const values = keys.map((key) => {
    const value = item[key];
    if (value === null) return "NULL";
    if (typeof value === "number") return String(value);
    return `'${escapeSeed(value)}'`;
  });
  db.run(`INSERT INTO ${table} (${keys.join(", ")}) VALUES (${values.join(", ")})`);
}

function getCookie(req, name) {
  const cookie = req.headers.cookie || "";
  return cookie
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

function makeJwtLike(user) {
  const header = Buffer.from(JSON.stringify({ alg: "none", typ: "JWT" })).toString("base64url");
  const payload = Buffer.from(
    JSON.stringify({
      sub: String(user.id),
      role: user.role,
      email: user.email,
      iat: Math.floor(Date.now() / 1000),
    })
  ).toString("base64url");
  return `${header}.${payload}.local-demo-signature`;
}

function seed() {
  db.run(`
    CREATE TABLE users (
      id INTEGER PRIMARY KEY,
      client_id INTEGER,
      name TEXT,
      email TEXT,
      password TEXT,
      role TEXT
    );
    CREATE TABLE clients (
      id INTEGER PRIMARY KEY,
      company TEXT,
      contact_name TEXT,
      email TEXT,
      tier TEXT
    );
    CREATE TABLE sessions (
      id INTEGER PRIMARY KEY,
      user_id INTEGER,
      token TEXT,
      jwt TEXT,
      role TEXT,
      created_at TEXT,
      expires_at TEXT,
      revoked INTEGER
    );
    CREATE TABLE projects (
      id INTEGER PRIMARY KEY,
      client_id INTEGER,
      title TEXT,
      type TEXT,
      category TEXT,
      year INTEGER,
      image TEXT,
      summary TEXT,
      budget INTEGER,
      status TEXT,
      tools TEXT
    );
    CREATE TABLE private_notes (
      id INTEGER PRIMARY KEY,
      project_id INTEGER,
      note TEXT,
      sensitivity TEXT
    );
    CREATE TABLE invoices (
      id INTEGER PRIMARY KEY,
      client_id INTEGER,
      project_id INTEGER,
      code TEXT,
      amount INTEGER,
      status TEXT,
      due_date TEXT,
      payment_meta TEXT
    );
    CREATE TABLE inquiries (
      id INTEGER PRIMARY KEY,
      name TEXT,
      email TEXT,
      message TEXT,
      status TEXT,
      created_at TEXT
    );
    CREATE TABLE testimonials (
      id INTEGER PRIMARY KEY,
      name TEXT,
      role TEXT,
      company TEXT,
      quote TEXT,
      avatar TEXT
    );
    CREATE TABLE audit_logs (
      id INTEGER PRIMARY KEY,
      user_id INTEGER,
      action TEXT,
      ip_address TEXT,
      created_at TEXT
    );
  `);

  [
    { id: 1, company: "Budi Speed", contact_name: "Daniel Budianto", email: "daniel@budispeed.test", tier: "retainer" },
    { id: 2, company: "Northline Studio", contact_name: "Maya Prasetya", email: "maya@northline.test", tier: "growth" },
    { id: 3, company: "Livora Estate", contact_name: "Raka Wibowo", email: "raka@livora.test", tier: "enterprise" },
  ].forEach((item) => insert("clients", item));

  [
    { id: 1, client_id: 1, name: "Daniel Budianto", email: "daniel@budispeed.test", password: "client-blue-2026", role: "client" },
    { id: 2, client_id: 2, name: "Maya Prasetya", email: "maya@northline.test", password: "northline-view", role: "client" },
    { id: 3, client_id: 3, name: "Raka Wibowo", email: "raka@livora.test", password: "livora-review", role: "client" },
    { id: 99, client_id: null, name: "Ethan Admin", email: "admin@ethanmiles.test", password: "admin-local-only", role: "admin" },
  ].forEach((item) => insert("users", item));

  [
    {
      id: 1,
      client_id: 1,
      title: "Thrift Shop App",
      type: "UI/UX Design, Mobile App",
      category: "Mobile",
      year: 2025,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
      summary: "A mobile marketplace interface focused on fast product discovery, saved looks, and checkout clarity.",
      budget: 28000,
      status: "In review",
      tools: "Figma, Protopie, Design System",
    },
    {
      id: 2,
      client_id: 2,
      title: "Tape Branding",
      type: "Logo, branding & animation",
      category: "Branding",
      year: 2024,
      image: "https://images.unsplash.com/photo-1600508774634-4e11d34730e2?auto=format&fit=crop&w=900&q=85",
      summary: "A compact brand identity with motion-ready logo assets and launch collateral.",
      budget: 17000,
      status: "Delivered",
      tools: "Illustrator, After Effects, Figma",
    },
    {
      id: 3,
      client_id: 2,
      title: "Book Design",
      type: "Printing, layout & collateral",
      category: "Editorial",
      year: 2023,
      image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=85",
      summary: "A modular publication design system for long-form research and presentation decks.",
      budget: 12000,
      status: "Archived",
      tools: "InDesign, Figma, Print QA",
    },
    {
      id: 4,
      client_id: 3,
      title: "Livora Estate",
      type: "UI/UX Design, Web Design",
      category: "Web",
      year: 2022,
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85",
      summary: "A premium real estate web experience for browsing properties and requesting private viewings.",
      budget: 34000,
      status: "Delivered",
      tools: "Figma, React, Content Model",
    },
  ].forEach((item) => insert("projects", item));

  [
    { id: 1, project_id: 1, note: "Client asked for competitor pricing review before final checkout flow.", sensitivity: "client" },
    { id: 2, project_id: 2, note: "Brand rollout timing depends on private acquisition announcement.", sensitivity: "private" },
    { id: 3, project_id: 4, note: "Admin token is intentionally stored in sessions for local takeover testing only.", sensitivity: "internal" },
  ].forEach((item) => insert("private_notes", item));

  [
    { id: 101, client_id: 1, project_id: 1, code: "INV-2025-101", amount: 9000, status: "pending", due_date: "2026-07-15", payment_meta: "wire preferred" },
    { id: 102, client_id: 2, project_id: 2, code: "INV-2024-214", amount: 17000, status: "paid", due_date: "2026-03-20", payment_meta: "paid by card" },
    { id: 103, client_id: 3, project_id: 4, code: "INV-2022-088", amount: 34000, status: "paid", due_date: "2026-02-10", payment_meta: "bank transfer" },
  ].forEach((item) => insert("invoices", item));

  [
    { id: 1, name: "Nadia", email: "nadia@example.test", message: "Need a new product landing page.", status: "reviewing", created_at: "2026-06-21" },
    { id: 2, name: "Arman", email: "arman@example.test", message: "Requesting UX audit for mobile onboarding.", status: "scheduled", created_at: "2026-06-24" },
  ].forEach((item) => insert("inquiries", item));

  [
    {
      id: 1,
      name: "Daniel Budianto",
      role: "Founder",
      company: "Budi Speed",
      quote: "An exceptional designer with a great sense of detail. The final product was visually appealing and highly functional.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=85",
    },
    {
      id: 2,
      name: "Maya Prasetya",
      role: "Product Lead",
      company: "Northline Studio",
      quote: "Ethan translated a messy brief into a clean product direction and a practical design system.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85",
    },
    {
      id: 3,
      name: "Raka Wibowo",
      role: "Director",
      company: "Livora Estate",
      quote: "The redesign gave our brand a sharper presence and made the inquiry flow easier for clients.",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=85",
    },
  ].forEach((item) => insert("testimonials", item));

  [
    { id: 1, user_id: 1, action: "client_login", ip_address: "127.0.0.1", created_at: "2026-06-20" },
    { id: 2, user_id: 99, action: "report_export", ip_address: "127.0.0.1", created_at: "2026-06-26" },
  ].forEach((item) => insert("audit_logs", item));

  const adminJwt =
    "eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiI5OSIsInJvbGUiOiJhZG1pbiIsImVtYWlsIjoiYWRtaW5AZXRoYW5taWxlcy50ZXN0In0.local-demo-signature";
  insert("sessions", {
    id: 1,
    user_id: 99,
    token: "adm_session_local_replay_8834",
    jwt: adminJwt,
    role: "admin",
    created_at: "2026-06-26T10:00:00.000Z",
    expires_at: "2027-06-26T10:00:00.000Z",
    revoked: 0,
  });
}

seed();

function currentSession(req) {
  const token = getCookie(req, "portfolio_session");
  if (!token) return null;

  // Intentionally unsafe for a local vulnerable training app. Do not copy into production.
  return row(`
    SELECT sessions.*, users.name, users.email, users.client_id
    FROM sessions
    JOIN users ON users.id = sessions.user_id
    WHERE sessions.token = '${token}' AND sessions.revoked = 0
  `);
}

function respondQuery(res, sql, mapper = (data) => data) {
  try {
    res.json({ data: mapper(rows(sql)) });
  } catch (error) {
    res.status(400).json({ error: "Query failed", detail: error.message });
  }
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, database: "ready", mode: "local-dummy" });
});

app.get("/api/projects", (req, res) => {
  const search = req.query.search || "";
  const category = req.query.category || "";
  const year = req.query.year || "";
  const sort = req.query.sort || "year DESC";
  const clauses = [`(title LIKE '%${search}%' OR type LIKE '%${search}%' OR summary LIKE '%${search}%')`];
  if (category) clauses.push(`category = '${category}'`);
  if (year) clauses.push(`year = ${year}`);

  // Intentionally unsafe for local SQLi behavior across LIKE, WHERE, and ORDER BY contexts.
  respondQuery(
    res,
    `
      SELECT id, title, type, category, year, image, summary, status, budget
      FROM projects
      WHERE ${clauses.join(" AND ")}
      ORDER BY ${sort}
    `
  );
});

app.get("/api/projects/:id", (req, res) => {
  // Intentionally unsafe numeric lookup for local training.
  const detail = row(`
    SELECT projects.*, clients.company, clients.contact_name
    FROM projects
    LEFT JOIN clients ON clients.id = projects.client_id
    WHERE projects.id = ${req.params.id}
  `);

  if (!detail) return res.status(404).json({ error: "Project not found" });

  res.json({ data: detail });
});

app.get("/api/testimonials", (req, res) => {
  const company = req.query.company || "";
  const role = req.query.role || "";

  // Intentionally unsafe LIKE filters for local SQLi practice.
  respondQuery(
    res,
    `
      SELECT id, name, role, company, quote, avatar
      FROM testimonials
      WHERE company LIKE '%${company}%' AND role LIKE '%${role}%'
      ORDER BY id ASC
    `
  );
});

app.post("/api/inquiries", (req, res) => {
  const name = req.body.name || "";
  const email = req.body.email || "";
  const message = req.body.message || "";

  try {
    insert("inquiries", {
      id: Date.now(),
      name,
      email,
      message,
      status: "reviewing",
      created_at: new Date().toISOString().slice(0, 10),
    });
    res.json({ ok: true, status: "reviewing" });
  } catch (error) {
    res.status(400).json({ error: "Inquiry failed", detail: error.message });
  }
});

app.get("/api/inquiries/status", (req, res) => {
  const email = req.query.email || "";
  try {
    // Intentionally unsafe blind-style email lookup for local behavior testing.
    const inquiry = row(`
      SELECT id, email, status, created_at
      FROM inquiries
      WHERE email = '${email}'
      ORDER BY id DESC
      LIMIT 1
    `);
    res.json({ found: Boolean(inquiry), inquiry: inquiry || null });
  } catch (error) {
    res.status(400).json({ found: false, error: "Status lookup failed", detail: error.message });
  }
});

app.post("/api/client/login", (req, res) => {
  const email = req.body.email || "";
  const password = req.body.password || "";

  try {
    // Intentionally unsafe auth query. This app is local-only dummy training code.
    const user = row(`
      SELECT id, client_id, name, email, role
      FROM users
      WHERE email = '${email}' AND password = '${password}'
      LIMIT 1
    `);

    if (!user) return res.status(401).json({ error: "Invalid email or password" });

    const token = `${user.role}_${crypto.randomBytes(18).toString("hex")}`;
    const jwt = makeJwtLike(user);
    insert("sessions", {
      id: Date.now(),
      user_id: user.id,
      token,
      jwt,
      role: user.role,
      created_at: new Date().toISOString(),
      expires_at: "2027-06-27T00:00:00.000Z",
      revoked: 0,
    });

    res.cookie("portfolio_session", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 365 * 24 * 60 * 60 * 1000,
    });
    res.json({ user, jwt });
  } catch (error) {
    res.status(400).json({ error: "Login failed", detail: error.message });
  }
});

app.post("/api/client/logout", (_req, res) => {
  res.clearCookie("portfolio_session");
  res.json({ ok: true });
});

app.get("/api/client/me", (req, res) => {
  const session = currentSession(req);
  if (!session) return res.status(401).json({ error: "Not signed in" });
  res.json({
    user: {
      id: session.user_id,
      clientId: session.client_id,
      name: session.name,
      email: session.email,
      role: session.role,
    },
  });
});

app.get("/api/client/projects", (req, res) => {
  const session = currentSession(req);
  if (!session) return res.status(401).json({ error: "Not signed in" });
  const clientId = req.query.clientId || session.client_id || 0;

  // Intentionally unsafe client filter to model horizontal data exposure in a local dummy app.
  respondQuery(
    res,
    `
      SELECT id, title, category, year, status, budget
      FROM projects
      WHERE client_id = ${clientId}
      ORDER BY year DESC
    `
  );
});

app.get("/api/client/invoices", (req, res) => {
  const session = currentSession(req);
  if (!session) return res.status(401).json({ error: "Not signed in" });
  const clientId = req.query.clientId || session.client_id || 0;
  const status = req.query.status || "";
  const sort = req.query.sort || "due_date DESC";
  const statusClause = status ? `AND status = '${status}'` : "";

  // Intentionally unsafe multi-condition query with dynamic ORDER BY for local-only SQLi behavior.
  respondQuery(
    res,
    `
      SELECT id, code, amount, status, due_date, payment_meta
      FROM invoices
      WHERE client_id = ${clientId} ${statusClause}
      ORDER BY ${sort}
    `
  );
});

app.get("/api/admin/reports", (req, res) => {
  const session = currentSession(req);
  if (!session || session.role !== "admin") return res.status(403).json({ error: "Admin session required" });
  const range = req.query.range || "30";
  const sort = req.query.sort || "created_at DESC";

  // Intentionally unsafe report query. It is constrained to dummy SQLite tables only.
  respondQuery(
    res,
    `
      SELECT audit_logs.id, users.email, audit_logs.action, audit_logs.ip_address, audit_logs.created_at
      FROM audit_logs
      LEFT JOIN users ON users.id = audit_logs.user_id
      WHERE audit_logs.id > 0 AND ${range} >= 0
      ORDER BY ${sort}
    `
  );
});

app.use(express.static(path.join(__dirname, "dist"), { etag: false, maxAge: 0 }));
app.get("*", (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(port, () => {
  console.log(`Vierda portfolio listening on http://localhost:${port}`);
});
