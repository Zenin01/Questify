const express = require('express');
const router = express.Router();
const controller = require('../controllers/battlePassController');
const auth = require('../middleware/auth');

router.get('/', controller.get);
router.post('/add-xp', auth, controller.addXP);

module.exports = router;
