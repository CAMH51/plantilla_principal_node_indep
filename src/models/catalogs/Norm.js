const {DataTypes} = require('sequelize');
const sequelize = require('../../config/dbPostrgres');

const Norm = sequelize.define('norm',{
        norm_id:{
            type:DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey:true
        },
        name:{
            type:DataTypes.STRING(10),
            allowNull: false,
            unique: true,
        },
        ref:{
            type:DataTypes.STRING(50),
            allowNull:false
        },
        title:{
            type:DataTypes.TEXT,
            allowNull:true,
        },
        scope:{
            type:DataTypes.TEXT,
            allowNull: true
        },
        active:{
            type:DataTypes.BOOLEAN,
            allowNull:false,
            defaultValue:true
        }

    },
    {
        tableName:'norms',
        timestamps:true,
        scopes:{
            inactivos:{where:{active:false}},
            activos:{where:{active:true}}
        }
    }
);

module.exports = Norm;