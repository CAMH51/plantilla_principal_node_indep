const router = require('express').Router();

router.get('/',(req, res)=>{
    res.send('Funcionando correctamente');
})

module.exports= router;