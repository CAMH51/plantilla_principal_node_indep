const router = require('express').Router();
const stepCtrl = require('../controllers/step.controller');
const {uploadNone} = require('../middlewares/formData');

router.get('/',stepCtrl.listStep);
router.post('/new',uploadNone,stepCtrl.createStep);
router.post('/:id',uploadNone,stepCtrl.updateStep);

module.exports = router;