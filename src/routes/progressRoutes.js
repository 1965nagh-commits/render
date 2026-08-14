const { Router } = require('express');
const controller = require('../controllers/progressController');

const router = Router();

router.get('/summary', controller.summary);

module.exports = router;
