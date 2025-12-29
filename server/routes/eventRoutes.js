const express = require('express');
const router = express.Router();
const {
    getEvents,
    createEvent,
    deleteEvent,
    rsvpEvent,
    cancelRsvp,
    updateEvent
} = require('../controllers/eventController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/')
    .get(getEvents)
    .post(protect, createEvent);

router.route('/:id')
    .put(protect, updateEvent)
    .delete(protect, deleteEvent);

router.route('/:id/rsvp')
    .post(protect, rsvpEvent);

router.route('/:id/cancel')
    .post(protect, cancelRsvp);

module.exports = router;
