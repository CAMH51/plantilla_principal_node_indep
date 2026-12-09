const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const express = require('express');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');

const router = require('./routes');

const nonceMiddleware = require('./middlewares/nonce');
const app = express();

app.set('trust proxy', 1);

const isProduction = process.env.NODE_ENV === 'production';

app.use(nonceMiddleware);
app.use(
    helmet({
        contentSecurityPolicy:{
            directives:{
                defaultSrc:["'self'"],
                styleSrc:[
                    "'self'",
                    (req, res) => `'nonce-${res.locals.nonce}'`,
                    'https://cdn.jsdelivr.net', 
                    'https://cdn.datatables.net',
                    'https://code.jquery.com/'
                ],
                styleSrcAttr: ["'unsafe-inline'"],
                scriptSrc: [
                    "'self'",
                    (req, res) => `'nonce-${res.locals.nonce}'`,
                    'https://cdn.jsdelivr.net',
                    'https://cdn.datatables.net',
                    'https://code.jquery.com/'
                    ],
                fontSrc:["'self'",'https://cdn.jsdelivr.net', 'data:'],
                imgSrc:["'self'",'data:'],
                connectSrc:[
                    "'self'",
                    "https://cdn.jsdelivr.net",
                    "http://localhost:3311"
                ].filter(Boolean),
                frameSrc:["'self'"],
                objectSrc:["'self'"],
                frameAncestors:["'self'"], //refuerza la protección anti-clickjacking
                ...(isProduction ? {} : { upgradeInsecureRequests: null }),
            },
        },
        // Se fuerza HTTPS mediante cabecera Strict-Transport-Security (HSTS) solo en producción
        hsts: isProduction ? {
            maxAge: 31536000, // 1 año en segundos (RFC 6797 / OWASP)
            includeSubDomains: true,
            preload: true,
        } : false,
    })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended: true, limit:'1mb'}));

app.use(
    express.static(path.join(__dirname, 'public'), {
        maxAge: '1d',
        immutable: true,
        setHeaders: (res) => {
            res.setHeader('Cache-Control', 'public, max-age=86400, immutable');
        },
    })
);

app.disable('x-powered-by');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/',router);

module.exports = {
    app
}