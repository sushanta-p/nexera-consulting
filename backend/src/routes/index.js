const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const authCtrl = require('../controllers/authController');
const inquiryCtrl = require('../controllers/inquiryController');
const testimonialCtrl = require('../controllers/testimonialController');
const contentCtrl = require('../controllers/contentController');

// Auth
router.post('/auth/login', authCtrl.login);
router.get('/auth/me', auth, authCtrl.me);
router.put('/auth/change-password', auth, authCtrl.changePassword);

// Public
router.post('/inquiries', inquiryCtrl.create);
router.get('/services', contentCtrl.getServices);
router.get('/destinations', contentCtrl.getDestinations);
router.get('/testimonials', testimonialCtrl.getPublic);
router.get('/settings', contentCtrl.getSettings);

// Admin - Inquiries
router.get('/admin/inquiries', auth, inquiryCtrl.getAll);
router.get('/admin/inquiries/stats', auth, inquiryCtrl.stats);
router.get('/admin/inquiries/:id', auth, inquiryCtrl.getById);
router.put('/admin/inquiries/:id', auth, inquiryCtrl.updateStatus);
router.delete('/admin/inquiries/:id', auth, inquiryCtrl.deleteOne);

// Admin - Testimonials
router.get('/admin/testimonials', auth, testimonialCtrl.getAll);
router.post('/admin/testimonials', auth, testimonialCtrl.create);
router.put('/admin/testimonials/:id', auth, testimonialCtrl.update);
router.delete('/admin/testimonials/:id', auth, testimonialCtrl.deleteOne);

// Admin - Services
router.get('/admin/services', auth, contentCtrl.getAllServices);
router.post('/admin/services', auth, contentCtrl.createService);
router.put('/admin/services/:id', auth, contentCtrl.updateService);
router.delete('/admin/services/:id', auth, contentCtrl.deleteService);

// Admin - Destinations
router.get('/admin/destinations', auth, contentCtrl.getAllDestinations);
router.post('/admin/destinations', auth, contentCtrl.createDestination);
router.put('/admin/destinations/:id', auth, contentCtrl.updateDestination);
router.delete('/admin/destinations/:id', auth, contentCtrl.deleteDestination);

// Admin - Settings
router.get('/admin/settings', auth, contentCtrl.getSettings);
router.put('/admin/settings', auth, contentCtrl.updateSettings);

module.exports = router;
