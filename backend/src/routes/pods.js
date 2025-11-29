const express = require('express');
const router = express.Router();
const controller = require('../controllers/podsController');
const auth = require('../middleware/auth');

router.get('/', controller.list);
router.post('/', auth, controller.create);

module.exports = router;
