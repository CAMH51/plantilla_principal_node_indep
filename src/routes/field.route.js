const router = require('express').Router();
const fieldCtrl = require('../controllers/field.controller');
const {uploadNone} = require('../middlewares/formData');

router.get('/',fieldCtrl.listFiels);
router.post('/new',uploadNone,fieldCtrl.createField);
router.post('/:id',uploadNone,fieldCtrl.updateField);

module.exports = router;