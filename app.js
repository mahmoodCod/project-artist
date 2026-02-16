const express = require('express');
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./config/swagger.js');
const pagesRoutes = require('./routes/fille.js');

const app = express();
const PORT = 3000;

// میدل‌ویر برای JSON
app.use(bodyParser.json());

// Swagger UI — مستندات API (spec از URL لود می‌شود تا UI درست بالا بیاد)
app.get('/api-docs.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.json(swaggerDocument);
});
const swaggerOptions = { swaggerOptions: { url: '/api-docs.json' } };
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(null, swaggerOptions));

// مسیر صفحات
app.use('/pages', pagesRoutes);

// مسیر برای گرفتن کل سایت (branding، منو و contact)
const { readSiteData } = require('./utils/fille.js');
app.get('/site', (req, res) => {
  const siteData = readSiteData();
  res.json(siteData);
});

// مدیریت خطاهای عمومی
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
