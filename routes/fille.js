const express = require('express');
const router = express.Router();
const pagesController = require('../controllers/fille.js');

router.get('/', pagesController.getAllPages);
router.get('/:slug', pagesController.getPage);
router.post('/', pagesController.createPage);
router.put('/:slug', pagesController.updatePage);
router.delete('/:slug', pagesController.deletePage);

module.exports = router;
