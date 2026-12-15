const router = require('express').Router();
const sectionCtrl = require('../controllers/section.controller');
const {uploadNone} = require('../middlewares/formData');

router.get('/:id',sectionCtrl.listSection);
router.post('/new',uploadNone,sectionCtrl.createSection);
router.post('/:id',uploadNone,sectionCtrl.updateSection);

module.exports = router;