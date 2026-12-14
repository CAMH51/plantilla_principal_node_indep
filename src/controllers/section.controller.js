const {
    Section,
    Field,
    Step,
    sequelize
} = require('../models');


const listSection = async(req, res) =>{
    const steps = await Step.findAll();

    const sections = await Section.findAll({
        include:[
            {model:Field, as:'fields'}
        ],
        order:[['createdAt','DESC']]
    });

    res.render('dashboard',{
        page:'sections/index',
        title:'Listado de Secciones Dinámicas',
        description:'Administración de secciones dinámicas',
        steps,
        sections
    })
}

const maxOrden = async(req, res) =>{
    const {id} = req.params.id;

    const orden = await Section.findOne({
        attributes:[[sequelize.fn('MAX',sequelize.col('display_orden')),'maxOrden']],
        where:{fk_step_id:id},
        raw:true
    })

    return res.status(200).json({success:true,orden:orden?.maxOrden || 0})
}


const createSection = async(req, res) =>{
    const {name, display_order,step_id} = req.body;

    try {
        
        const created = await Step.create({
            name:String(name).trim(),
            display_order:Number(display_order),
            fk_step_id:String(step_id).trim(),
            active: true
        });
    
        return res.status(200).json({success:true,msg:'Sección agregado correctamente', data:created});
    } catch (error) {
        return res.status(500).json({success:false,msg:'Error al agregar la sección', error:error.message});
    }
}

const updateSection = async(req, res) =>{
    const section = await Section.findByPk(req.params.id);

    if(!section){
        return res.status(404).json({success:false,msg:'Sección no encontrado.'})
    }

    const {name, display_order,step_id, active} = req.body;

    try {
        
       const update = await Section.update({
            name,
            display_order,
            fk_step_id: step_id,
            active: active === 'on' || active === 'true'
        });

        return res.status(200).json({success:true,msg:'Sección actualizado correctamente', data:update});
    } catch (error) {
        return res.status(500).json({success:false,msg:'Error al agregar el sección', error:error.message});
    }

}

module.exports= {
    listSection,
    maxOrden,
    createSection,
    updateSection
}