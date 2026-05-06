const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');

router.post('/register', async (req, res) => {
    try {
        const { name, regNo, marks, address, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            name,
            regNo,
            marks: Number(marks),
            address,
            email,
            password: hashedPassword
        });
        await newUser.save();
        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/stats', async (req, res) => {
    try {
        const stats = await User.aggregate([
            {
                $bucket: {
                    groupBy: "$marks",
                    boundaries: [0, 41, 71, 101],
                    default: "Other",
                    output: {
                        count: { $sum: 1 },
                        students: { $push: { name: "$name", marks: "$marks" } }
                    }
                }
            },
            { $sort: { "_id": -1 } }
        ]);
        res.json(stats);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;