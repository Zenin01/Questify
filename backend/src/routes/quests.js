const express = require('express');
const router = express.Router();
const controller = require('../controllers/questsController');
const auth = require('../middleware/auth');

router.get('/', controller.getAll);
router.post('/', auth, controller.create);
router.post('/:id/accept', auth, controller.accept);
router.patch('/:id/complete', auth, controller.complete);
router.patch('/:id/progress', auth, controller.updateProgress);

module.exports = router;
