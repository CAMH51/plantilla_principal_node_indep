const {DataTypes} = require('sequelize');
const sequelize = require('../config/dbPostrgres');

const Field = sequelize.define('field',{
        field_id:{
            type:DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey:true
        },
        field_key:{
            type:DataTypes.STRING(120),
            allowNull: false,
            unique: true,
            validate: {
                is: /^[a-z][a-z0-9_]*\.[a-zA-Z][a-zA-Z0-9_]*$/
            }
        },
        fk_entity_scope_id:{
            type:DataTypes.UUID,
            allowNull:false
        },
        column_size:{
            type:DataTypes.INTEGER,
            allowNull:true
        },
        fk_section_id:{
            type:DataTypes.UUID,
            allowNull:false
        },
        label:{
            type:DataTypes.TEXT,
            allowNull:false
        },
        fk_field_type_id:{
            type:DataTypes.UUID,
            allowNull:false
        },
        fk_origin_id:{
            type:DataTypes.UUID,
            allowNull:false
        },
        help_text:{
            type:DataTypes.TEXT,
            allowNull:true
        },
        options_json:{
            type:DataTypes.JSONB,
            allowNull:true,
        },
        is_required:{
            type:DataTypes.BOOLEAN,
            allowNull:false,
            defaultValue:true,
        },
        // Referencia externa/normativa (sin FK local en PostgreSQL por ahora)
        fk_norm_id:{
            type:DataTypes.STRING(20),
            allowNull:true
        },
        default_value:{
            type:DataTypes.TEXT,
            allowNull:true
        },
        display_order:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        printed_in_report:{
            type:DataTypes.BOOLEAN,
            defaultValue:true,
        },
        is_system:{
            type:DataTypes.BOOLEAN,
            defaultValue:false,
        },
        active:{
            type:DataTypes.BOOLEAN,
            allowNull:false,
            defaultValue:true
        }
    },
    {
        tableName:'fields',
        timestamps:true,
        indexes:[
            { fields: ['fk_section_id'] },
            { fields: ['fk_entity_scope_id'] },
            { fields: ['fk_field_type_id'] },
            { fields: ['fk_origin_id'] },
            { fields: ['fk_section_id', 'display_order'] }
        ],
        scopes:{
            inactivos:{where:{active:false}},
            activos:{where:{active:true}}
        }
    }
);

module.exports = Field;