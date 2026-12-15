const {
    Field,
    Section,
    FieldType,
    Origin,
    Norm
} = require('../models');


const listFiels = async(req, res) =>{


    const [sections,fieldTypes,origins,norms] = await Promise.all([
        Section.findAll(),
        FieldType.findAll(),
        Origin.findAll(),
        Norm.findAll()
    ]);

    const fields = await Field.findAll({
        order:[['createdAt','DESC']]
    });

    res.render('dashboard',{
        page:'fields/index',
        title:'Listado de Campos Dinámicos',
        description:'Administración de campos dinámicos',
        fields,
        sections,
        fieldTypes,
        origins,
        norms
    })
}

const toBool = (val) => ['1', 1, 'on', 'true', true].includes(val);

const parseOptionsJson = (raw) => {
    if (Array.isArray(raw)) return raw.length ? raw : null;
    if (!raw || !String(raw).trim()) return null;

    const options = String(raw)
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
            const idx = line.indexOf('=');
            if (idx === -1) {
                return { value: line, label: line };
            }
            const value = line.slice(0, idx).trim();
            const label = line.slice(idx + 1).trim() || value;
            return { value, label };
        })
        .filter((opt) => opt.value);

    return options.length ? options : null;
};

const createField = async(req, res) =>{
    const {
        field_key, column_size, section_id, label, field_type_id,
        origin_id, help_text, options_json, is_required, norm_id,
        default_value, display_order
    } = req.body;

    try {
        const created = await Field.create({
            field_key: String(field_key).trim(),
            column_size: Number(column_size),
            fk_section_id: String(section_id).trim(),
            label: String(label).trim(),
            fk_field_type_id: String(field_type_id).trim(),
            fk_origin_id: String(origin_id).trim(),
            help_text: help_text ? String(help_text).trim() : null,
            options_json: parseOptionsJson(options_json),
            is_required: toBool(is_required),
            fk_norm_id: norm_id ? String(norm_id).trim() : null,
            default_value: default_value ? String(default_value).trim() : null,
            display_order: Number(display_order),
            printed_in_report: true,
            is_system: false,
        });

        return res.status(200).json({success:true,msg:'Campo agregado correctamente', data:created});
    } catch (error) {
        return res.status(500).json({success:false,msg:'Error al agregar el campo', error:error.message});
    }
}


const updateField = async(req, res) =>{
    const field = await Field.findByPk(req.params.id);

    if(!field){
        return res.status(404).json({success:false,msg:'Campo no encontrado.'})
    }

    const {
        field_key, column_size, section_id, label, field_type_id,
        origin_id, help_text, options_json, is_required, norm_id,
        default_value, display_order, active
    } = req.body;

    try {
        const updated = await field.update({
            field_key: String(field_key).trim(),
            column_size: Number(column_size),
            fk_section_id: String(section_id).trim(),
            label: String(label).trim(),
            fk_field_type_id: String(field_type_id).trim(),
            fk_origin_id: String(origin_id).trim(),
            help_text: help_text ? String(help_text).trim() : null,
            options_json: parseOptionsJson(options_json),
            is_required: toBool(is_required),
            fk_norm_id: norm_id ? String(norm_id).trim() : null,
            default_value: default_value ? String(default_value).trim() : null,
            display_order: Number(display_order),
            active: toBool(active)
        });

        return res.status(200).json({success:true,msg:'Campo actualizado correctamente', data:updated});
    } catch (error) {
        return res.status(500).json({success:false,msg:'Error al actualizar el campo', error:error.message});
    }

}

module.exports = {
    listFiels,
    createField,
    updateField
}