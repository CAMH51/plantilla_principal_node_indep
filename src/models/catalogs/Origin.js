const {DataTypes} = require('sequelize');
const sequelize = require('../../config/dbPostrgres');

const Origin = sequelize.define('origin',{
        origin_id:{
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
        tableName:'origins',
        timestamps:true,
        scopes:{
            inactivos:{where:{active:false}},
            activos:{where:{active:true}}
        }
    }
);

module.exports = Origin;