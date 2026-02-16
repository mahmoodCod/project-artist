const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./config/swagger.js');
const pagesRoutes = require('./routes/fille.js');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// روت ساده برای چک کردن سرور و لینک به Swagger
app.get('/', (req, res) => {
  res.send(`
    <h1>Project Music API</h1>
    <p>سرور روشنه.</p>
    <ul>
      <li><a href="/api-docs/">مستندات Swagger (کلیک کن)</a></li>
      <li><a href="/site">GET /site</a></li>
      <li><a href="/pages">GET /pages</a></li>
    </ul>
  `);
});

// Swagger UI — spec مستقیم پاس داده می‌شه تا در هر مرورگری درست بیاد
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// مسیرهای صفحات
app.use('/pages', pagesRoutes);

// مسیر برای گرفتن کل سایت (branding، منو و contact)
const { readSiteData } = require('./utils/fille.js');
app.get('/site', (req, res) => {
  const siteData = readSiteData();
  res.json(siteData);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`برای اشتراک با دوست: در ترمینال دیگر بزن npm run share`);
});
