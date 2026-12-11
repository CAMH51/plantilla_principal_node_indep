const {
    Step,
    Section,
    Field,
    RenderType
} = require('../models');

const listStep = async(req, res) =>{
    const maxStep = (await Step.max('step_number')) || 0;
    const renderType = await RenderType.findAll();

    const steps = await Step.findAll({
        include:[
            {model:Section, as:'sections', include:[
                {model:Field, as:'fields'}
            ]}
        ],
        order:[['step_number','ASC']]
    });

    console.log('steps',steps);

    res.render('dashboard',{
        page:'steps/index',
        title:'Listado de pasos dinámicos',
        description:'Administración de pasos dinámicos',
        steps,
        maxStep,
        renderType
    })
}

const createStep = async(req, res) =>{
    const {code, step_number,title,subtitle,kicker,render_id, icon} = req.body;

    console.log('Body', req.body);
    const maxStep = (await Step.max('step_number')) || 0;
    const cleanCode = String(code || '').trim().toLocaleLowerCase().replace(/[^a-z0-9_-]/g, '_') || `step_custom_${Date.now()}`;

    try {
        
        const created = await Step.create({
            code:cleanCode,
            step_number: Number(step_number) || maxStep + 1,
            title: String(title || 'Nuevo paso personalizado').trim(),
            subtitle:String(subtitle || '').trim(),
            kicker: String(kicker || 'PASO PERSONALIZADO' ).trim(),
            fk_render_id: render_id ,
            icon:icon || 'bi-sliders',
            is_system:false,
            is_active: true
        });
    
        return res.status(200).json({success:true,msg:'Paso agregado correctamente', data:created});
    } catch (error) {
        return res.status(500).json({success:false,msg:'Error al agregar el paso', error:error.message});
    }
}

const updateStep = async(req, res) =>{
    const step = await Step.findByPk(req.params.id);

    if(!step){
        return res.status(404).json({success:false,msg:'Paso no encontrado.'})
    }

    const {code,title,subtitle,kicker,render_id, icon, active} = req.body;

    const cleanCode = String(code || '').trim().toLocaleLowerCase().replace(/[^a-z0-9_-]/g, '_') || `step_custom_${Date.now()}`;
    try {
        
       const update = await step.update({
            code:  cleanCode,
            title: title,
            subtitle: subtitle,
            kicker: kicker,
            fk_render_id:render_id,
            icon: icon,
            isActive: active === 'on' || active === 'true'
        });

        return res.status(200).json({success:true,msg:'Paso actualizado correctamente', data:update});
    } catch (error) {
        return res.status(500).json({success:false,msg:'Error al agregar el paso', error:error.message});
    }

}

module.exports= {
    listStep,
    createStep,
    updateStep
}