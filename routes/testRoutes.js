const express = require('express');
const { testController } = require('../controllers/testcontroller');

//Router Object
const router = express.Router();

//Routes
router.get('/test', (req, res) => {
    res.json({
        message:"Welcome to Blood Bank API",
        success: true
    });
});

//Exports
module.exports = router;
