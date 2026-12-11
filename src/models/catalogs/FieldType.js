const {DataTypes} = require('sequelize');
const sequelize = require('../../config/dbPostrgres');

const FieldType = sequelize.define('field_type',{
        field_type_id:{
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
        tableName:'fields_types',
        timestamps:true,
        scopes:{
            inactivos:{where:{active:false}},
            activos:{where:{active:true}}
        }
    }
);

module.exports = FieldType;