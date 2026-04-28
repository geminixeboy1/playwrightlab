const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();
const upload = multer({ storage: multer.memoryStorage() });
const PORT = process.env.PORT || 3100;

const users = [
  { email: 'admin@playwrightlab.dev', password: 'playwright', name: 'Avery Morgan', role: 'QA Director', plan: 'Enterprise' },
  { email: 'learner@playwrightlab.dev', password: 'playwright', name: 'Sam Rivera', role: 'Automation Engineer', plan: 'Pro' }
];

const labs = [
  {
    id: 'beginner-locators',
    level: 'Beginner',
    title: 'Locators, Assertions, and Auto-Waiting',
    minutes: 20,
    featureCount: 11,
    testFile: 'tests/01-foundations.spec.js',
    summary: 'Practice resilient locators, web-first assertions, role queries, filtering, frames, and auto-wait behavior.',
    features: ['getByRole', 'getByLabel', 'getByText', 'locator.filter', 'expect(locator)', 'auto-waiting', 'frames', 'test.step']
  },
  {
    id: 'forms-files',
    level: 'Beginner',
    title: 'Forms, Uploads, Downloads, and Dialogs',
    minutes: 25,
    featureCount: 10,
    testFile: 'tests/02-forms-files.spec.js',
    summary: 'Work with inputs, selects, checkboxes, uploads, downloads, native dialogs, and keyboard flows.',
    features: ['fill', 'selectOption', 'setInputFiles', 'download events', 'dialog events', 'keyboard', 'drag and drop']
  },
  {
    id: 'auth-state',
    level: 'Intermediate',
    title: 'Authentication and Storage State',
    minutes: 30,
    featureCount: 9,
    testFile: 'tests/03-auth-storage.spec.js',
    summary: 'Create reusable login state, verify cookies/localStorage, and test guarded routes across projects.',
    features: ['storageState', 'cookies', 'localStorage', 'fixtures', 'baseURL', 'projects']
  },
  {
    id: 'network-api',
    level: 'Intermediate',
    title: 'Network Control and API Testing',
    minutes: 35,
    featureCount: 15,
    testFile: 'tests/04-network-api.spec.js',
    summary: 'Mock, inspect, fulfill, abort, and validate requests while combining browser tests with APIRequestContext.',
    features: ['page.route', 'waitForResponse', 'request fixture', 'HAR-ready flow', 'headers', 'JSON validation']
  },
  {
    id: 'visual-mobile',
    level: 'Advanced',
    title: 'Visual, Mobile, Accessibility, and Emulation',
    minutes: 40,
    featureCount: 13,
    testFile: 'tests/05-visual-mobile.spec.js',
    summary: 'Exercise screenshots, viewport/device emulation, geolocation, color scheme, reduced motion, and accessibility checks.',
    features: ['screenshots', 'toHaveScreenshot', 'devices', 'viewport', 'geolocation', 'permissions', 'colorScheme']
  },
  {
    id: 'advanced-runtime',
    level: 'Advanced',
    title: 'Runtime, Tracing, Parallelism, and Debugging',
    minutes: 45,
    featureCount: 16,
    testFile: 'tests/06-advanced-runtime.spec.js',
    summary: 'Use workers, annotations, soft assertions, console/page errors, tracing, videos, retries, and serial/parallel modes.',
    features: ['trace viewer', 'video', 'console', 'pageerror', 'annotations', 'retries', 'parallel', 'serial', 'testInfo']
  }
];

const auditEvents = [
  { id: 1001, type: 'login', actor: 'Avery Morgan', status: 'success', region: 'IN-MAA', risk: 'low' },
  { id: 1002, type: 'billing', actor: 'Sam Rivera', status: 'review', region: 'US-SFO', risk: 'medium' },
  { id: 1003, type: 'api-key', actor: 'CI Runner', status: 'blocked', region: 'EU-FRA', risk: 'high' }
];

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function activeUser(req) {
  const email = req.headers['x-lab-user'] || req.query.user || '';
  return users.find((user) => user.email === email) || users[0];
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'Playwright Lab', timestamp: new Date().toISOString() });
});

app.get('/api/labs', (req, res) => {
  res.json({ labs, totalFeatures: labs.reduce((sum, lab) => sum + lab.featureCount, 0) });
});

app.get('/api/labs/:id', (req, res) => {
  const lab = labs.find((item) => item.id === req.params.id);
  if (!lab) return res.status(404).json({ error: 'Lab not found' });
  res.json({ lab });
});

app.post('/api/login', (req, res) => {
  const user = users.find((item) => item.email === req.body.email && item.password === req.body.password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  res.cookie('lab_session', Buffer.from(user.email).toString('base64'), { httpOnly: false, sameSite: 'lax' });
  res.json({ user: { email: user.email, name: user.name, role: user.role, plan: user.plan } });
});

app.post('/api/logout', (req, res) => {
  res.clearCookie('lab_session');
  res.json({ ok: true });
});

app.get('/api/me', (req, res) => {
  res.json({ user: activeUser(req) });
});

app.get('/api/audit-events', (req, res) => {
  const status = req.query.status;
  const filtered = status ? auditEvents.filter((event) => event.status === status) : auditEvents;
  res.json({ events: filtered });
});

app.post('/api/checkout', (req, res) => {
  const amount = Number(req.body.amount || 0);
  if (!req.body.plan) return res.status(422).json({ error: 'Plan is required' });
  if (amount < 10) return res.status(422).json({ error: 'Amount must be at least 10' });
  res.json({ id: `chk_${Date.now()}`, plan: req.body.plan, amount, status: 'approved' });
});

app.post('/api/upload', upload.single('artifact'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  res.json({ filename: req.file.originalname, size: req.file.size, mimetype: req.file.mimetype });
});

app.get('/download/sample-report.csv', (req, res) => {
  res.setHeader('Content-Disposition', 'attachment; filename="sample-report.csv"');
  res.type('text/csv').send('lab,level,status\nlocators,beginner,ready\nnetwork,intermediate,ready\nvisual,advanced,ready\n');
});

app.get('/embedded-frame', (req, res) => {
  res.send(`<!doctype html><html><body><button aria-label="Approve embedded request">Approve</button><p>Frame approval queue</p></body></html>`);
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Playwright Lab is running at http://localhost:${PORT}`);
});
