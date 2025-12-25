const router = require('express').Router();
const c = require('../controllers/contact.controller');

router.post('/contact-sales', c.contactSales);
router.post('/contact-us', c.contactUs);

module.exports = router;