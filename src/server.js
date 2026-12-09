const { app } = require('./app');
const port = process.env.PORT || 3000;
const {buildLogger} = require('./plugins');
const sequelize = require('./config/dbPostrgres');

const logger = buildLogger('server.js');

async function startServer(){

    await sequelize.authenticate();
    logger.log('Conexion a la base de datos establecida correctamente.');

    await sequelize.sync({alter: true});
    
    app.listen(port, () =>{
        logger.log(`Servidor corriendo en http://localhost:${port}`)
    })
}


startServer();