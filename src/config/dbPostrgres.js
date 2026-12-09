const { Sequelize } = require('sequelize');

// Opcional: sobreescribir cómo los Date se convierten a JSON en toda la app
Date.prototype.toJSON = function () {
    return this.toLocaleString('sv-SE', {
        timeZone: 'America/Mexico_City',
        hour12: false
    }).replace(' ', 'T'); // Devuelve ej: "2026-11-11T13:27:34"
};

const sequelize = new Sequelize(
    process.env.PG_DB_NAME,
    process.env.PG_DB_USER,
    process.env.PG_DB_PASSWORD,
    {
        host: process.env.PG_DB_HOST,
        port: process.env.PG_DB_PORT,
        dialect: 'postgres',
        timezone: '-06:00', // Offset de CDMX para escritura en Sequelize
        dialectOptions: {
            useUTC: false
        },
        hooks: {
            afterConnect: async (connection) => {
                await connection.query("SET TIME ZONE 'America/Mexico_City';");
            }
        },
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        },
        define: {
            timestamps: true,
            underscored: true
        }
    }
);

module.exports = sequelize;