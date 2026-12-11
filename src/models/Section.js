const {DataTypes} = require('sequelize');
const sequelize = require('../config/dbPostrgres');

const Section = sequelize.define('section',{
        section_id:{
            type:DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey:true
        },
        name:{
            type:DataTypes.STRING(100),
            allowNull: false,
        },
        fk_step_id:{
            type:DataTypes.UUID,
            allowNull:false
        },
        display_order:{
            type:DataTypes.INTEGER,
            allowNull:false,
            defaultValue:1
        },
        active:{
            type:DataTypes.BOOLEAN,
            allowNull:false,
            defaultValue:true
        }
    },
    {
        tableName:'sections',
        timestamps:true,
        indexes:[
            { fields: ['fk_step_id'] },
            { unique: true, fields: ['fk_step_id', 'name'], name: 'uq_sections_step_name' }
        ],
        scopes:{
            inactivos:{where:{active:false}},
            activos:{where:{active:true}}
        }
    }
);

module.exports = Section;