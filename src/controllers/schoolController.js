const School = require('../models/School');
const Joi = require('joi');

const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) + 
              Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
              Math.sin(dLon/2) * Math.sin(dLon/2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
};

exports.addSchool = async (req, res) => {
    try {
        const schema = Joi.object({
            name: Joi.string().required(),
            address: Joi.string().required(),
            latitude: Joi.number().required(),
            longitude: Joi.number().required()
        });

        const { error, value } = schema.validate(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });

        const result = await School.create(value);
        res.status(201).json({ message: 'School added', schoolId: result._id });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
};

exports.listSchools = async (req, res) => {
    try {
        let lat = parseFloat(req.query.latitude);
        let lon = parseFloat(req.query.longitude);

        if (!lat || !lon) return res.status(400).json({ error: 'Valid latitude and longitude required' });

        const schools = await School.find();

        let data = schools.map(s => {
            let distance = calculateDistance(lat, lon, s.latitude, s.longitude);
            return { ...s._doc, distance: parseFloat(distance.toFixed(2)) };
        });

        data.sort((a, b) => a.distance - b.distance);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
};
