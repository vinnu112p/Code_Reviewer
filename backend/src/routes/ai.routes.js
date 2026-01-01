const express = require('express');
const aicontroller = require('../controller/ai.controller'); 
const router = express.Router();


    router.get('/get-response', aicontroller.getResponse);

module.exports = router;