const router = require('express').Router();

router.use('/steps', require('./step.route'));
router.use('/sections',require('./section.route'));
router.use('/fields', require('./field.route'));

router.get('/',(req, res)=>{
    res.send('Funcionando correctamente');
});

router.get('/dashboard', (req, res) =>{
    res.render('dashboard',{
        page:'dashboard/index',
        title:"Dashboard"
    })
});

module.exports= router;