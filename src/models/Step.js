const {DataTypes} = require('sequelize');
const sequelize = require('../config/dbPostrgres');

const Step = sequelize.define('step',{
        step_id:{
            type:DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey:true
        },
        code:{
            type:DataTypes.STRING(80),
            allowNull: false,
            unique: true,
            validate: {
              is: /^[a-z0-9_-]+$/i
            }
        },
        step_number: {
          type: DataTypes.INTEGER,
          allowNull: false,
          defaultValue: 1
        },
        title: {
          type: DataTypes.STRING(160),
          allowNull: false
        },
        subtitle: {
          type: DataTypes.TEXT,
          allowNull: true
        },
        kicker: {
          type: DataTypes.STRING(120),
          allowNull: true
        },
        fk_render_id: {
          type: DataTypes.UUID,
          allowNull: false
        },
        icon: {
          type: DataTypes.STRING(40),
          allowNull: true,
          defaultValue: 'bi-layers'
        },
        is_system: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false
        },
        active:{
            type:DataTypes.BOOLEAN,
            allowNull:false,
            defaultValue:true
        }

    },
    {
        tableName:'steps',
        timestamps:true,
        indexes:[
            { fields: ['fk_render_id'] },
            { fields: ['step_number'] }
        ],
        scopes:{
            inactivos:{where:{active:false}},
            activos:{where:{active:true}}
        }
    }
);

module.exports = Step;