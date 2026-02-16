const { readSiteData, writeSiteData } = require('../utils/fille.js');
const SiteModel = require('../models/fille.js');
const { validatePageData } = require('../validations/fille.js');

function getAllPages(req, res) {
  try {
    const data = readSiteData();
    const site = new SiteModel(data);
    res.json(site.pages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

function getPage(req, res) {
  const { slug } = req.params;
  const data = readSiteData();
  const site = new SiteModel(data);
  const page = site.getPage(slug);
  if (!page) return res.status(404).json({ error: 'Page not found' });
  res.json(page);
}

function createPage(req, res) {
  const errors = validatePageData(req.body);
  if (errors.length > 0) return res.status(400).json({ errors });

  const data = readSiteData();
  const site = new SiteModel(data);
  const newPage = site.addPage({
    title: req.body.title,
    slug: req.body.slug,
    content: req.body.content
  });
  writeSiteData(site.getData());
  res.status(201).json(newPage);
}

function updatePage(req, res) {
  const { slug } = req.params;
  const errors = validatePageData(req.body);
  if (errors.length > 0) return res.status(400).json({ errors });

  const data = readSiteData();
  const site = new SiteModel(data);
  const page = site.updatePage(slug, {
    title: req.body.title,
    slug: req.body.slug,
    content: req.body.content
  });
  if (!page) return res.status(404).json({ error: 'Page not found' });

  writeSiteData(site.getData());
  res.json(page);
}

function deletePage(req, res) {
  const { slug } = req.params;
  const data = readSiteData();
  const site = new SiteModel(data);
  const deleted = site.deletePage(slug);
  if (!deleted) return res.status(404).json({ error: 'Page not found' });

  writeSiteData(site.getData());
  res.status(204).send();
}

module.exports = {
  getAllPages,
  getPage,
  createPage,
  updatePage,
  deletePage
};
