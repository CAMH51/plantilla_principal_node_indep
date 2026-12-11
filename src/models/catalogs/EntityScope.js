const {DataTypes} = require('sequelize');
const sequelize = require('../../config/dbPostrgres');

const EntityScope = sequelize.define('entity_scope',{
        entity_scope_id:{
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
        tableName:'entities_scopes',
        timestamps:true,
        scopes:{
            inactivos:{where:{active:false}},
            activos:{where:{active:true}}
        }
    }
);

module.exports = EntityScope;