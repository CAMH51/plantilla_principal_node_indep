const sequelize = require('../config/dbPostrgres');

const Step = require('./Step');
const Section = require('./Section');
const Field = require('./Field');

const RenderType = require('./catalogs/RenderType');
const Origin = require('./catalogs/Origin');
const FieldType = require('./catalogs/FieldType');
const EntityScope = require('./catalogs/EntityScope');
const Norm = require('./catalogs/Norm');

// 1. RenderType <-> Step (1:N)
RenderType.hasMany(Step, {
    foreignKey: { name: 'fk_render_id', allowNull: false },
    sourceKey: 'render_id',
    as: 'steps',
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
});
Step.belongsTo(RenderType, {
    foreignKey: { name: 'fk_render_id', allowNull: false },
    targetKey: 'render_id',
    as: 'renderType',
});

// 2. Step <-> Section (1:N)
Step.hasMany(Section, {
    foreignKey: { name: 'fk_step_id', allowNull: false },
    sourceKey: 'step_id',
    as: 'sections',
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
});
Section.belongsTo(Step, {
    foreignKey: { name: 'fk_step_id', allowNull: false },
    targetKey: 'step_id',
    as: 'step',
});

// 3. Section <-> Field (1:N)
Section.hasMany(Field, {
    foreignKey: { name: 'fk_section_id', allowNull: false },
    sourceKey: 'section_id',
    as: 'fields',
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
});
Field.belongsTo(Section, {
    foreignKey: { name: 'fk_section_id', allowNull: false },
    targetKey: 'section_id',
    as: 'section',
});

// 4. EntityScope <-> Field (1:N)
/* EntityScope.hasMany(Field, {
    foreignKey: { name: 'fk_entity_scope_id', allowNull: false },
    sourceKey: 'entity_scope_id',
    as: 'fields',
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
});
Field.belongsTo(EntityScope, {
    foreignKey: { name: 'fk_entity_scope_id', allowNull: false },
    targetKey: 'entity_scope_id',
    as: 'entityScope',
}); */

// 5. FieldType <-> Field (1:N)
FieldType.hasMany(Field, {
    foreignKey: { name: 'fk_field_type_id', allowNull: false },
    sourceKey: 'field_type_id',
    as: 'fields',
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
});
Field.belongsTo(FieldType, {
    foreignKey: { name: 'fk_field_type_id', allowNull: false },
    targetKey: 'field_type_id',
    as: 'fieldType',
});

// 6. Origin <-> Field (1:N)
Origin.hasMany(Field, {
    foreignKey: { name: 'fk_origin_id', allowNull: false },
    sourceKey: 'origin_id',
    as: 'fields',
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
});
Field.belongsTo(Origin, {
    foreignKey: { name: 'fk_origin_id', allowNull: false },
    targetKey: 'origin_id',
    as: 'origin',
});

module.exports = {
    sequelize,
    Step,
    Section,
    Field,
    RenderType,
    Origin,
    FieldType,
    EntityScope,
    Norm
};
