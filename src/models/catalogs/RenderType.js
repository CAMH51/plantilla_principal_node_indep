const {DataTypes} = require('sequelize');
const sequelize = require('../../config/dbPostrgres');

const RenderType = sequelize.define('render_type',{
        render_id:{
            type:DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey:true
        },
        name:{
            type:DataTypes.STRING(80),
            allowNull: false,
            unique: true,
        },
        active:{
            type:DataTypes.BOOLEAN,
            allowNull:false,
            defaultValue:true
        }

    },
    {
        tableName:'render_types',
        timestamps:true,
        scopes:{
            inactivos:{where:{active:false}},
            activos:{where:{active:true}}
        }
    }
);

module.exports = RenderType;