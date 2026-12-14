const {
    Field
} = require('../models');


const listFiels = async(req, res) =>{
    const fields = await Field.findAll({
        order:[['createdAt','DESC']]
    });

    res.render('dashboard',{
        page:'sections/index',
        title:'Listado de Campos Dinámicas',
        description:'Administración de campos dinámicas',
        fields
    })
}

const createField = async(req, res) =>{
    const {field_key, entities_scope,column_size, section_id, label, field_type_id, origin_id,help_text, options_json, is_required, norm_id, default_value} = req.body;

    try {
        
        const created = await Step.create({
            field_key:String(field_key).trim(),
            fk_entities_scope_id:String(entities_scope).trim(),
            column_size:Number(column_size),
            fk_section_id:String(section_id).trim(),
            label,
            fk_field_type_id:String(field_type_id).trim(),
            fk_origin_id:String(origin_id).trim(),
            help_text,
            options_json,
            is_required,
            fk_norm_id:norm_id,
            default_value,
            display_order:Number(display_order),
            printed_in_report:true,
            is_system:false,
        });
    
        return res.status(200).json({success:true,msg:'Sección agregado correctamente', data:created});
    } catch (error) {
        return res.status(500).json({success:false,msg:'Error al agregar la sección', error:error.message});
    }
}


const updateField = async(req, res) =>{
    const Field = await Field.findByPk(req.params.id);

    if(!Field){
        return res.status(404).json({success:false,msg:'Field no encontrado.'})
    }

    const {field_key, entities_scope,column_size, section_id, label, field_type_id, origin_id,help_text, options_json, is_required, norm_id, default_value, active} = req.body;

    try {
        
       const update = await Section.update({
            field_key:String(field_key).trim(),
            fk_entities_scope_id:String(entities_scope).trim(),
            column_size:Number(column_size),
            fk_section_id:String(section_id).trim(),
            label,
            fk_field_type_id:String(field_type_id).trim(),
            fk_origin_id:String(origin_id).trim(),
            help_text,
            options_json,
            is_required,
            fk_norm_id:norm_id,
            default_value,
            display_order:Number(display_order),
            printed_in_report:true,
            is_system:false,
            active: active === 'on' || active === 'true'
        });

        return res.status(200).json({success:true,msg:'Sección actualizado correctamente', data:update});
    } catch (error) {
        return res.status(500).json({success:false,msg:'Error al agregar el sección', error:error.message});
    }

}

module.exports = {
    listFiels,
    createField,
    updateField
}