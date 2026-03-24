const express = require('express');
const { registerForEvent, getMyRegistrations, getAllRegistrations, updateRegistrationStatus, deleteRegistration } = require('../controllers/registrationController');
const { protect, admin } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.route('/')
  .post(protect, upload.single('abstractFile'), registerForEvent)
  .get(protect, admin, getAllRegistrations);

router.get('/myregistrations', protect, getMyRegistrations);

router.put('/:id/status', protect, admin, updateRegistrationStatus);
router.delete('/:id', protect, admin, deleteRegistration);

module.exports = router;
