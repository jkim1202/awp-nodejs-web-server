const express = require('express');
const router = express.Router();
const controller = require('../controllers/carControllers')

// Mounted at /cars in app.js.
router.get('/:id', controller.getCar);
router.get('/', controller.getCars);
router.post('/', controller.createCar);
router.delete('/:id', controller.deleteCar);

module.exports = router;
