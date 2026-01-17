const geocoder = require('../utils/geocoder');

// @desc    Reverse geocoding
// @route   GET /api/v1/geocode/reverse
// @access  Public
exports.reverseGeocode = async (req, res, next) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({
        success: false,
        error: 'lat and lng are required'
      });
    }

    const result = await geocoder.reverse({
      lat: Number(lat),
      lon: Number(lng)
    });

    res.status(200).json({
      success: true,
      count: result.length,
      data: result
    });
  } catch (err) {
    next(err);
  }
};
