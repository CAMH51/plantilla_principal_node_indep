const winston = require('winston');
const {combine, timestamp, json} = winston.format;

const timezoned = () => {
  return new Date().toLocaleString('sv-SE', {
    timeZone: 'America/Mexico_City',
    hour12: false
  });
};

const logger = winston.createLogger({
  level: 'info',
  format: combine(
    timestamp({format: timezoned}),
    json(),
  ),
  transports: [
    //
    // - Write all logs with importance level of `error` or higher to `error.log`
    //   (i.e., error, fatal, but not other levels)
    //
    new winston.transports.File({ filename: './log/error.log', level: 'error' }),
    //
    // - Write all logs with importance level of `info` or higher to `combined.log`
    //   (i.e., fatal, error, warn, and info, but not trace)
    //
    new winston.transports.File({ filename: './log/combined.log' }),
  ],
});


if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }));
}


module.exports = function buildLogger(service){
    return {
        log:(msg)=>{
            logger.log('info',{msg, service});
        },
        error:(msg)=>{
            logger.error('error', {msg, service});
        }
    }
}