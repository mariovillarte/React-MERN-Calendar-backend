
/*
    Event Routes
    /api/events
*/


const { check } = require("express-validator");
const { getEventos, crearEvento, actualizarEvento, eliminarEvento } = require("../controllers/events");
const { validarJwt } = require("../middlewares/validar-jwt");
const { Router } = require("express");
const { validarCampos } = require("../middlewares/validar-campos");
const { isDate } = require("../helpers/isDate");

const router = Router();

//Todas  tienen que pasar por la validacion del JWT
router.use( validarJwt );


//Obtener eventos
router.get('/', getEventos);

//Crear evento
router.post(
    '/',
    [
     check('title', 'El titulo es obligatorio').not().isEmpty(),
     check('start', 'Fecha de inicio es obligatorio').custom( isDate ),
     check('end', 'Fecha de finalizacion es obligatorio').custom( isDate ),
     validarCampos
    ],
     crearEvento,
    );
 
//Actualizar evento
router.put('/:id', 
    [
     check('title', 'El titulo es obligatorio').not().isEmpty(),
     check('start', 'Fecha de inicio es obligatorio').custom( isDate ),
     check('end', 'Fecha de finalizacion es obligatorio').custom( isDate ),
     validarCampos
    ], 
    actualizarEvento
);

//Borrar evento
router.delete('/:id', eliminarEvento );

module.exports = router;
