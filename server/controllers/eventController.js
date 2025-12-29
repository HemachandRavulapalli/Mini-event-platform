const Event = require('../models/Event.js');

// @desc    Fetch all events
// @route   GET /api/events
// @access  Public
const getEvents = async (req, res) => {
    try {
        const events = await Event.find({}).sort({ date: 1 }).populate('creator', 'name');
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create an event
// @route   POST /api/events
// @access  Private
const createEvent = async (req, res) => {
    try {
        const { title, description, date, location, capacity, image } = req.body;

        const event = new Event({
            title,
            description,
            date,
            location,
            capacity,
            image, // Expecting Base64 string
            creator: req.user._id,
            attendees: [],
        });

        const createdEvent = await event.save();
        res.status(201).json(createdEvent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private
const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (event) {
            if (event.creator.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized to delete this event' });
            }
            await event.deleteOne();
            res.json({ message: 'Event removed' });
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    RSVP to an event
// @route   POST /api/events/:id/rsvp
// @access  Private
const rsvpEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user._id;

        // 1. Check if user already joined (Optimization / UX)
        const existing = await Event.findOne({ _id: id, attendees: userId });
        if (existing) {
            return res.status(400).json({ message: 'You have already RSVPed to this event' });
        }

        // 2. Atomic Update with Concurrency Check (Capacity)
        // Condition: Size of attendees array < Capacity
        // Use $addToSet to strictly prevent duplicates even in race conditions
        const event = await Event.findOneAndUpdate(
            {
                _id: id,
                $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] }
            },
            { $addToSet: { attendees: userId } },
            { new: true }
        );

        if (!event) {
            // Could be 404 or Full
            const checkEvent = await Event.findById(id);
            if (!checkEvent) return res.status(404).json({ message: 'Event not found' });
            return res.status(400).json({ message: 'Event is full' });
        }

        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Cancel RSVP
// @route   POST /api/events/:id/cancel
// @access  Private
const cancelRsvp = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        // Pull user from attendees
        event.attendees = event.attendees.filter(
            (attendeeId) => attendeeId.toString() !== req.user._id.toString()
        );

        await event.save();
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private
const updateEvent = async (req, res) => {
    try {
        const { title, description, date, location, capacity, image } = req.body;
        const event = await Event.findById(req.params.id);

        if (event) {
            if (event.creator.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized to edit this event' });
            }

            event.title = title || event.title;
            event.description = description || event.description;
            event.date = date || event.date;
            event.location = location || event.location;
            event.capacity = capacity || event.capacity;
            if (image) event.image = image;

            const updatedEvent = await event.save();
            res.json(updatedEvent);
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getEvents, createEvent, deleteEvent, rsvpEvent, cancelRsvp, updateEvent };
