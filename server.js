require("dotenv").config();
const express = require("express");
const session = require("express-session");
const helmet = require("helmet");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.join(__dirname, "data");
const VISITS_FILE = path.join(DATA_DIR, "visits.json");

fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(VISITS_FILE)) fs.writeFileSync(VISITS_FILE, "[]", "utf8");

app.disable("x-powered-by");
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: false, limit: "20kb" }));

app.use(session({
  name: "private_access_session",
  secret: process.env.SESSION_SECRET || "local-only-change-this-secret-before-hosting",
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: "lax", secure: false, maxAge: 1000 * 60 * 60 * 4 }
}));

app.use(express.static(path.join(__dirname, "public")));

function readVisits() {
  try {
    const data = JSON.parse(fs.readFileSync(VISITS_FILE, "utf8"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
function writeVisits(visits) {
  fs.writeFileSync(VISITS_FILE, JSON.stringify(visits.slice(-5000), null, 2), "utf8");
}
function admins() {
  return [
    { username: process.env.ADMIN_USER_1 || "admin1", password: process.env.ADMIN_PASSWORD_1 || "change-this-password-1" },
    { username: process.env.ADMIN_USER_2 || "admin2", password: process.env.ADMIN_PASSWORD_2 || "change-this-password-2" }
  ];
}
function requireAdmin(req, res, next) {
  if (req.session && req.session.adminUser) return next();
  return res.status(401).json({ error: "Avval admin paneliga kiring." });
}

app.post("/api/visit", (req, res) => {
  const visits = readVisits();
  visits.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    time: new Date().toISOString(),
    page: typeof req.body?.page === "string" ? req.body.page.slice(0, 100) : "/"
  });
  writeVisits(visits);
  res.json({ ok: true });
});

app.post("/api/login", (req, res) => {
  const username = String(req.body?.username || "").slice(0, 100);
  const password = String(req.body?.password || "").slice(0, 200);
  const found = admins().find(a => a.username === username && a.password === password);
  if (!found) return res.status(401).json({ error: "Login yoki parol noto'g'ri." });
  req.session.adminUser = found.username;
  res.json({ ok: true, username: found.username });
});

app.post("/api/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

app.get("/api/me", (req, res) => {
  res.json({ loggedIn: Boolean(req.session?.adminUser), username: req.session?.adminUser || null });
});

app.get("/api/visits", requireAdmin, (req, res) => {
  const visits = readVisits().slice().reverse();
  res.json({
    username: req.session.adminUser,
    total: visits.length,
    today: visits.filter(v => new Date(v.time).toDateString() === new Date().toDateString()).length,
    visits: visits.slice(0, 500)
  });
});

app.get("/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Private Access ishlayapti: http://localhost:${PORT}`);
});
