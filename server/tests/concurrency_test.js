const mongoose = require('mongoose');
const Event = require('../models/Event');
const User = require('../models/User');
const dotenv = require('dotenv');

dotenv.config();

const runTest = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB');

        // 1. Setup Data
        // Create a dummy host
        const host = await User.create({
            name: 'Host',
            email: `host_${Date.now()}@test.com`,
            password: '123'
        });

        // Create an event with Capacity 1
        const event = await Event.create({
            title: 'Concurrency Test Event',
            description: 'Testing Race Conditions',
            date: new Date(),
            location: 'Test Lab',
            capacity: 1, // CRITICAL: Only 1 spot
            creator: host._id
        });

        console.log(`Event Created: ${event._id} with Capacity: ${event.capacity}`);

        // Create 5 Users who will race
        const users = [];
        for (let i = 0; i < 5; i++) {
            users.push(await User.create({
                name: `Racer ${i}`,
                email: `racer_${i}_${Date.now()}@test.com`,
                password: '123'
            }));
        }

        console.log('5 Racers Created. Starting Race...');

        // 2. Simulate Concurrent Requests
        // We will simulate the logic inside the controller:
        // Event.findOneAndUpdate({ _id: id, $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] } }, { $push: { attendees: userId } })

        const racePromises = users.map((user, index) => {
            return Event.findOneAndUpdate(
                {
                    _id: event._id,
                    $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] }
                },
                { $push: { attendees: user._id } },
                { new: true }
            ).then(res => {
                if (res) return `User ${index} WON`;
                else return `User ${index} Failed (Full)`;
            });
        });

        const results = await Promise.all(racePromises);

        console.log('Race Results:', results);

        // 3. Verify Final State
        const finalEvent = await Event.findById(event._id);
        console.log(`Final Attendee Count: ${finalEvent.attendees.length}`);

        if (finalEvent.attendees.length === 1) {
            console.log('SUCCESS: Concurrency handled correctly. Only 1 user joined.');
        } else {
            console.error(`FAILURE: Overbooking occurred! Count: ${finalEvent.attendees.length}`);
        }

        // Cleanup
        await User.deleteMany({ email: { $regex: /test.com$/ } });
        await Event.findByIdAndDelete(event._id);
        await mongoose.disconnect();

    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

runTest();
