
const path = require( 'path');
const express = require('express');
const { dbConnection } = require('./database/config');
const cors = require('cors');
require('dotenv').config();







//crear el servidor de express
const app = express();

//Base de Datos
dbConnection();

//CORS
app.use(cors());


//directorio publico
app.use(express.static('public'));

//lectura y parseo del body
app.use( express.json() );


//Ruta
app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/events'));

app.use( '*', ( req, res ) => { 
    res.sendFile( path.join( __dirname, 'public/index.html'));
 });



//escuchar peticiones
app.listen( process.env.PORT, () => { 
    console.log(`Servidor corriendo en puerto ${ process.env.PORT  }`)
 } );

