const express = require('express');
const router = express.Router();

const auth = require('./auth');
const quests = require('./quests');
const battlePass = require('./battlePass');
const pods = require('./pods');

router.use('/auth', auth);
router.use('/quests', quests);
router.use('/battle-pass', battlePass);
router.use('/pods', pods);

module.exports = router;
