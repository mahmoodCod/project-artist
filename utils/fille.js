const fs = require('fs');
const path = require('path');

const siteFile = path.join(__dirname, '../data/site.json');

const defaultSiteData = {
  pages: [],
  headerMenu: []
};

function readSiteData() {
  try {
    const data = fs.readFileSync(siteFile, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    if (err.code === 'ENOENT') {
      return { ...defaultSiteData };
    }
    throw err;
  }
}

function writeSiteData(data) {
  const dir = path.dirname(siteFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(siteFile, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = { readSiteData, writeSiteData };
